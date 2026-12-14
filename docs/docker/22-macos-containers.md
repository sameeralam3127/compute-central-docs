---
title: "Docker on macOS & Apple Silicon: Desktop vs Alternatives"
icon: lucide/laptop
description: "Run Docker containers on macOS and Apple Silicon: Docker Desktop vs OrbStack, Colima, Podman, and Apple container, plus Rosetta 2 amd64 emulation."
tags:
  - Docker
  - macOS
  - Apple Silicon
  - Beyond Docker
---

# Docker and Containers on macOS (Apple Silicon & Intel)

## What You'll Learn

- Why every Linux container on macOS runs inside a Linux virtual machine
- How Docker Desktop, OrbStack, Colima, Podman Desktop, and Apple's `container` compare
- How to handle Apple Silicon (`arm64`) vs. `linux/amd64` images with Rosetta 2
- Why `docker-osx` is the reverse direction (macOS inside a container on Linux)

## Quick Comparison: Best Docker Setup for macOS

| Tool | Model | Apple Silicon & Rosetta | Licensing | Best for |
|---|---|---|---|---|
| **Docker Desktop** | Managed Linux VM + GUI | Native `arm64`; Rosetta 2 for fast `amd64` emulation | Free for personal / small business; paid above thresholds | Standard Docker CLI, Compose, extensions, Kubernetes toggle |
| **OrbStack** | Lightweight Linux VM + GUI | Native `arm64`; fast Rosetta 2 `amd64` & VirtioFS | Commercial (free personal tier) | Fastest startup, lowest idle RAM/battery use, full Docker drop-in |
| **Colima** | Lima-managed Linux VM (CLI) | Native `arm64`; optional Rosetta with `vz` | Open source (MIT) | Free, scriptable Docker/containerd CLI replacement |
| **Podman Desktop** | Fedora CoreOS VM (`podman machine`) | Native `arm64`; QEMU/Rosetta support | Open source (Apache-2.0) | Rootless-first workflows and Kubernetes Pod YAML |
| **Apple `container`** | One micro-VM per container | Apple Silicon + macOS 26+ | Open source (Apache-2.0) | Per-container kernel isolation on modern macOS |

If you want a drop-in `docker` and `docker compose` workflow with zero migration friction, **OrbStack** and **Colima** are the most popular alternatives to **Docker Desktop** on Apple Silicon Macs.

## Why a VM Is Always Involved

Linux containers are Linux processes using Linux kernel features — namespaces, cgroups, overlayfs. The macOS kernel (XNU) has none of them. So a Mac runs Linux containers by running a **Linux kernel in a VM** and starting the containers there.

```mermaid
flowchart TB
    subgraph macOS
        CLI[docker CLI] -->|socket forwarded into the VM| VM
        FS["Your project folder"] -->|VirtioFS file sharing| VM
        PORT["localhost:8080"] -->|port forwarding| VM
        subgraph VM["Linux VM (Apple Virtualization framework)"]
            D[dockerd + containerd] --> C1[container]
            D --> C2[container]
        end
    end
```

On native Linux, containers share the host kernel directly. On a Mac, they share the **VM's** kernel.

## Docker Desktop on a Mac

Docker Desktop manages the VM for you and wires three things back to macOS:

| Integration | What it does | What to watch |
|---|---|---|
| **Socket forwarding** | The Mac's `docker` CLI talks to `dockerd` inside the VM | `docker context ls` shows `desktop-linux` |
| **File sharing** (VirtioFS) | Bind mounts from your Mac appear inside containers | Slower than native Linux for many small files |
| **Port forwarding** | `-p 8080:80` becomes reachable on the Mac's `localhost` | Published ports are forwarded by Desktop, not native iptables |

The VM has its own CPU, memory, and disk limits (Settings → Resources). A container killed with exit code 137 on a Mac may be hitting the **VM's** memory ceiling, not your Mac's.

### Speeding up file-heavy projects

```yaml
services:
  web:
    build: .
    volumes:
      - ./src:/app/src              # bind mount only the source you edit
      - node_modules:/app/node_modules   # keep dependencies inside a VM volume
volumes:
  node_modules: {}
```

Dependency directories with tens of thousands of files are the usual bottleneck. Named volumes live inside the VM and avoid file-sharing overhead. [Compose watch](18-docker-compose.md#watch-mode-for-development) is another option.

## Apple Silicon and Image Architecture

Apple silicon Macs are **arm64**. Most servers are **amd64**.

```bash
docker run --rm alpine uname -m                              # aarch64
docker run --rm --platform linux/amd64 alpine uname -m       # x86_64, emulated
```

- Pulling a multi-arch image gives you the arm64 variant — fast and native.
- An amd64-only image runs under emulation (Rosetta 2 on Apple Virtualization.framework, or QEMU): Rosetta 2 is much faster than QEMU for CPU-bound builds, though some low-level syscalls or AVX instructions still require native `amd64` hardware.
- An image you **build** on an Apple Silicon Mac is arm64 by default. Push it to amd64 servers and it fails with `exec format error`.

Enable **VirtioFS** and **Rosetta for x86_64/amd64 emulation** in Docker Desktop (**Settings → General / Features in development**) or Colima (`colima start --vm-type vz --vz-rosetta --mount-type virtiofs`) for near-native speed on M-series Macs.

Build for the target, or for both:

```bash
docker build --platform linux/amd64 -t myapp:1.0 .
docker buildx build --platform linux/amd64,linux/arm64 -t registry.example.com/myapp:1.0 --push .
```

Better still, build release images in CI on the target architecture — see [Dockerfiles](17-dockerfiles.md#multi-platform-builds).

## Alternatives to Docker Desktop

| Tool | Approach | Notes |
|---|---|---|
| **Colima** | Lima-managed VM running containerd or Docker | Open source, CLI-driven, works with the Docker CLI |
| **OrbStack** | Lightweight VM tuned for fast startup and file sharing | Commercial, Docker-compatible |
| **Podman Desktop** / `podman machine` | Podman inside a Fedora CoreOS VM | Rootless-first; see [Podman](20-podman.md) |
| **Rancher Desktop** | VM with containerd (`nerdctl`) or Docker, plus local Kubernetes | Open source |

```bash
brew install colima docker
colima start --cpu 4 --memory 8 --vm-type vz --mount-type virtiofs
docker context use colima
docker run --rm hello-world
```

All of these run Linux containers in a Linux VM. They differ in licensing, resource use, file-sharing performance, and extras such as bundled Kubernetes. Check Docker Desktop's subscription terms for larger organizations before standardizing on it.

!!! note "Running macOS inside Docker (`docker-osx`) is the opposite"
    If you are looking for `docker-osx` (running macOS *itself* inside a container on a Linux host via QEMU/KVM), that is separate from running Linux containers on a Mac. On Linux, `docker-osx` wraps a QEMU/KVM macOS VM inside a privileged container for CI or testing, and requires hardware virtualization (`/dev/kvm`) plus compliance with Apple's macOS licensing (Apple hardware).

## Apple's container Tool

Apple's open-source [`container`](https://github.com/apple/container) tool takes a different approach: instead of one shared VM running many containers, it runs **each Linux container in its own lightweight VM**, built on Apple's Containerization framework and Virtualization.framework. It consumes and produces OCI-compatible images from standard registries.

```mermaid
flowchart LR
    subgraph "Shared-VM model (Docker Desktop, Colima)"
        V1["One Linux VM"] --> A1[container] & A2[container] & A3[container]
    end
    subgraph "Per-container VM model (Apple container)"
        B1["micro-VM"] --> X1[container]
        B2["micro-VM"] --> X2[container]
    end
```

| | Shared VM | Per-container lightweight VM |
|---|---|---|
| Kernel boundary between containers | No — they share the VM's kernel | Yes — each has its own |
| Idle overhead | One VM always running | Resources per running container |
| Ecosystem | Docker CLI, Compose, extensions | Its own CLI; OCI images |

Getting started:

```bash
container system start
container run --rm docker.io/library/alpine:latest uname -a
container --help
```

Apple documents Apple silicon and a recent macOS release (macOS 26) as requirements, and the project is evolving quickly. Confirm the current [release documentation](https://github.com/apple/container) before relying on specific commands or adopting it for a team. Apple's [Virtualization documentation](https://developer.apple.com/documentation/virtualization/creating-and-running-a-linux-virtual-machine) explains the underlying framework.

## Common Mistakes

- Building on an Apple silicon Mac and deploying the arm64 image to amd64 servers.
- Assuming a performance problem seen through Mac file sharing will exist on Linux servers.
- Debugging OOM kills without checking the VM's memory allocation.
- Expecting host networking (`--network host`) to expose the Mac's interfaces — it's the VM's network.
- Treating Mac development results as proof of Linux production behavior without testing on Linux in CI.

## Check Your Understanding

1. Why can't macOS run Linux containers natively?
2. What three integrations does Docker Desktop provide between the VM and macOS?
3. How do you make sure an image built on an Apple silicon Mac runs on amd64 servers?
4. What's the key architectural difference between Docker Desktop and Apple's `container` tool?

## Next

Continue to [Monoliths and Microservices](23-monoliths-and-microservices.md).
