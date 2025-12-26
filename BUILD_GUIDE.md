# 🐳 Hướng dẫn Build và Push Docker Images

## 📋 Yêu cầu

- Docker đã cài đặt
- GitHub account
- GitHub Personal Access Token với quyền `write:packages`

## 🔐 Bước 1: Tạo GitHub Personal Access Token

1. Vào GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Tạo token mới với quyền `write:packages`
3. Copy token để dùng cho bước login

## 🚀 Bước 2: Build và Push Images

### Cách 1: Sử dụng Script (Khuyến nghị)

#### Windows (PowerShell):
```powershell
# 1. Mở file build-and-push.ps1 và thay <username> bằng GitHub username của bạn
# 2. Chạy script:
.\build-and-push.ps1
```

#### Linux/Mac:
```bash
# 1. Mở file build-and-push.sh và thay <username> bằng GitHub username của bạn
# 2. Cho phép execute:
chmod +x build-and-push.sh
# 3. Chạy script:
./build-and-push.sh
```

### Cách 2: Chạy thủ công

```bash
# 1. Login vào GitHub Container Registry
docker login ghcr.io
# Nhập username: <github-username>
# Nhập password: <github-personal-access-token>

# 2. Tạo buildx builder (chỉ cần làm 1 lần)
docker buildx create --name multiplatform --use

# 3. Build và push Backend
cd backend
docker buildx build --platform linux/amd64,linux/arm64 \
  -t ghcr.io/<username>/image-to-base64-backend:latest \
  --push .

# 4. Build và push Frontend
cd ../fontend
docker buildx build --platform linux/amd64,linux/arm64 \
  -t ghcr.io/<username>/image-to-base64-frontend:latest \
  --push .
```

## 📝 Bước 3: Cập nhật docker-compose.nobuild.yml

Mở file `docker-compose.nobuild.yml` và thay `<username>` bằng GitHub username của bạn:

```yaml
backend:
  image: ghcr.io/YOUR_USERNAME/image-to-base64-backend:latest

frontend:
  image: ghcr.io/YOUR_USERNAME/image-to-base64-frontend:latest
```

## 🎯 Bước 4: Chạy ứng dụng với pre-built images

```bash
docker compose -f docker-compose.nobuild.yml up -d
```

## 📦 Kiểm tra Images đã push

Vào GitHub repository của bạn → Packages để xem các images đã push.

## 🔄 Các lệnh hữu ích khác

### Xem images local:
```bash
docker images | grep image-to-base64
```

### Pull images từ registry:
```bash
docker pull ghcr.io/<username>/image-to-base64-backend:latest
docker pull ghcr.io/<username>/image-to-base64-frontend:latest
```

### Xóa buildx builder (nếu cần):
```bash
docker buildx rm multiplatform
```

## 💡 Lưu ý

- Images được build cho cả `linux/amd64` và `linux/arm64` (Apple Silicon, Raspberry Pi)
- Tag `latest` luôn trỏ đến version mới nhất
- Có thể thêm tag theo ngày: `ghcr.io/<username>/image-to-base64-backend:20241226`


