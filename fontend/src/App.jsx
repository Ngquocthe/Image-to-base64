import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [base64Result, setBase64Result] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [copied, setCopied] = useState(false);

    // Sử dụng proxy trong development, hoặc relative path trong production (Docker)
    // Trong Docker, nginx sẽ proxy /api requests đến backend
    const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '' : '');

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setError(null);
            setBase64Result(null);
            setCopied(false);

            // Tạo preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleConvert = async () => {
        if (!selectedFile) {
            setError('Vui lòng chọn một file ảnh');
            return;
        }

        setLoading(true);
        setError(null);
        setCopied(false);

        try {
            const formData = new FormData();
            formData.append('file', selectedFile);

            const response = await axios.post(`${API_URL}/api/image/convert`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                setBase64Result(response.data);
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.error || 'Đã xảy ra lỗi khi chuyển đổi');
            } else if (err.request) {
                setError('Không thể kết nối đến server. Vui lòng kiểm tra lại.');
            } else {
                setError('Đã xảy ra lỗi không xác định');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleReset = () => {
        setSelectedFile(null);
        setPreview(null);
        setBase64Result(null);
        setError(null);
        setCopied(false);
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <div className="app">
            <div className="container">
                <header className="header">
                    <h1>🖼️ Image to Base64 Converter</h1>
                    <p>Chuyển đổi hình ảnh sang định dạng Base64 một cách dễ dàng</p>
                </header>

                <div className="main-content">
                    <div className="upload-section">
                        <div className="upload-area">
                            {!preview ? (
                                <label htmlFor="file-input" className="upload-label">
                                    <div className="upload-icon">📁</div>
                                    <p className="upload-text">
                                        <strong>Click để chọn ảnh</strong> hoặc kéo thả vào đây
                                    </p>
                                    <p className="upload-hint">
                                        Hỗ trợ: JPG, PNG, GIF, BMP, WEBP (Tối đa 10MB)
                                    </p>
                                </label>
                            ) : (
                                <div className="preview-container">
                                    <img src={preview} alt="Preview" className="preview-image" />
                                    <div className="preview-info">
                                        <p><strong>Tên file:</strong> {selectedFile.name}</p>
                                        <p><strong>Kích thước:</strong> {formatFileSize(selectedFile.size)}</p>
                                    </div>
                                    <button onClick={handleReset} className="btn-reset">
                                        Chọn ảnh khác
                                    </button>
                                </div>
                            )}
                            <input
                                id="file-input"
                                type="file"
                                accept="image/*"
                                onChange={handleFileSelect}
                                className="file-input"
                            />
                        </div>

                        {selectedFile && (
                            <button
                                onClick={handleConvert}
                                disabled={loading}
                                className="btn-convert"
                            >
                                {loading ? 'Đang chuyển đổi...' : '🔄 Chuyển đổi sang Base64'}
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="error-message">
                            <span className="error-icon">⚠️</span>
                            {error}
                        </div>
                    )}

                    {base64Result && (
                        <div className="result-section">
                            <h2>✅ Kết quả chuyển đổi</h2>

                            <div className="result-info">
                                <div className="info-item">
                                    <span className="info-label">Tên file:</span>
                                    <span className="info-value">{base64Result.fileName}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Kích thước:</span>
                                    <span className="info-value">{formatFileSize(base64Result.fileSize)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Định dạng:</span>
                                    <span className="info-value">{base64Result.contentType}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Độ dài Base64:</span>
                                    <span className="info-value">{base64Result.base64.length} ký tự</span>
                                </div>
                            </div>

                            <div className="result-box">
                                <div className="result-header">
                                    <h3>Base64 String</h3>
                                    <button
                                        onClick={() => handleCopy(base64Result.base64)}
                                        className="btn-copy"
                                    >
                                        {copied ? '✅ Đã copy!' : '📋 Copy'}
                                    </button>
                                </div>
                                <textarea
                                    readOnly
                                    value={base64Result.base64}
                                    className="result-textarea"
                                    rows="6"
                                />
                            </div>

                            <div className="result-box">
                                <div className="result-header">
                                    <h3>Data URI</h3>
                                    <button
                                        onClick={() => handleCopy(base64Result.dataUri)}
                                        className="btn-copy"
                                    >
                                        {copied ? '✅ Đã copy!' : '📋 Copy'}
                                    </button>
                                </div>
                                <textarea
                                    readOnly
                                    value={base64Result.dataUri}
                                    className="result-textarea"
                                    rows="4"
                                />
                            </div>

                            <div className="preview-box">
                                <h3>Preview từ Base64</h3>
                                <img
                                    src={base64Result.dataUri}
                                    alt="Base64 Preview"
                                    className="base64-preview"
                                />
                            </div>
                        </div>
                    )}
                </div>

                <footer className="footer">
                    <p>Made with ❤️ using React & .NET Core</p>
                </footer>
            </div>
        </div>
    );
}

export default App;

