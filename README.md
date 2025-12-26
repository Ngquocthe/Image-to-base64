# 🖼️ Image to Base64 Converter

Ứng dụng chuyển đổi hình ảnh sang định dạng Base64 với giao diện đẹp và dễ sử dụng.

## 🚀 Tính năng

- ✅ Upload hình ảnh (JPG, PNG, GIF, BMP, WEBP)
- ✅ Chuyển đổi sang Base64 string
- ✅ Tạo Data URI để sử dụng trực tiếp
- ✅ Preview hình ảnh từ Base64
- ✅ Copy Base64 string hoặc Data URI
- ✅ Hiển thị thông tin file (tên, kích thước, định dạng)
- ✅ Giao diện đẹp, responsive

## 🛠️ Công nghệ sử dụng

### Frontend
- **React 18** - UI Framework
- **Vite** - Build tool
- **Axios** - HTTP Client
- **CSS3** - Styling với gradient và animations

### Backend
- **.NET Core 8.0** - Web API
- **ASP.NET Core** - Framework
- **Swagger** - API Documentation

## 📋 Yêu cầu

- Node.js 18+ (cho frontend)
- .NET SDK 8.0 (cho backend)
- Docker & Docker Compose (tùy chọn)

## 🏃 Cách chạy ứng dụng

### Cách 1: Chạy trực tiếp (Development)

#### Backend (.NET Core)

```bash
cd backend
dotnet restore
dotnet run
```

Backend sẽ chạy tại: `http://localhost:5000`

#### Frontend (React)

```bash
cd fontend
npm install
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:3000`

### Cách 2: Chạy với Docker

```bash
# Build và chạy cả frontend và backend
docker-compose up --build

# Chạy ở chế độ background
docker-compose up -d --build
```

Sau khi chạy:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`

## 📡 API Endpoints

### POST `/api/image/convert`
Chuyển đổi hình ảnh sang Base64

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image file)

**Response:**
```json
{
  "success": true,
  "base64": "iVBORw0KGgoAAAANS...",
  "dataUri": "data:image/png;base64,iVBORw0KGgoAAAANS...",
  "fileName": "image.png",
  "fileSize": 12345,
  "contentType": "image/png"
}
```

### GET `/api/image/health`
Kiểm tra trạng thái API

**Response:**
```json
{
  "status": "OK",
  "message": "API đang hoạt động"
}
```

## 📁 Cấu trúc thư mục

```
Image-to-base64/
├── backend/
│   ├── Controllers/
│   │   └── ImageController.cs
│   ├── Program.cs
│   ├── ImageToBase64.csproj
│   ├── appsettings.json
│   └── Dockerfile
├── fontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── nginx.conf
└── docker-compose.yml
```

## 🔧 Cấu hình

### Frontend Environment Variables

Tạo file `.env` trong thư mục `fontend/`:

```env
VITE_API_URL=http://localhost:5000
```

### Backend Configuration

Cấu hình trong `backend/appsettings.json`:

```json
{
  "Urls": "http://localhost:5000"
}
```

## 🎨 Tính năng UI

- **Drag & Drop**: Kéo thả file vào vùng upload
- **Preview**: Xem trước hình ảnh trước khi convert
- **Copy to Clipboard**: Copy Base64 hoặc Data URI với một click
- **Responsive Design**: Tương thích với mọi thiết bị
- **Modern UI**: Gradient background, smooth animations

## 📝 Giới hạn

- Kích thước file tối đa: **10MB**
- Định dạng hỗ trợ: JPG, JPEG, PNG, GIF, BMP, WEBP

## 🐛 Xử lý lỗi

Ứng dụng có xử lý lỗi cho các trường hợp:
- File không hợp lệ
- File quá lớn
- Định dạng không được hỗ trợ
- Lỗi kết nối server
- Lỗi xử lý file

## 📄 License

MIT License

## 👨‍💻 Tác giả

Made with ❤️ using React & .NET Core


