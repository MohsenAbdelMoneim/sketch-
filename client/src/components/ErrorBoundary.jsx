import {
  AlertTriangle,
  Home,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });

    if (import.meta.env?.DEV) {
      console.error(
        "ErrorBoundary caught an error:",
        error,
        errorInfo
      );
    }
  }

  componentDidUpdate(prevProps) {
    if (
      this.props.location &&
      prevProps.location !== this.props.location &&
      this.state.hasError
    ) {
      this.resetErrorState();
    }
  }

  componentWillUnmount() {
    if (this.reloadTimer) {
      clearTimeout(this.reloadTimer);
    }
  }

  resetErrorState = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign("/");
  };

  handleReset = () => {
    this.resetErrorState();
  };

  render() {
    const {
      hasError,
      error,
      errorInfo,
    } = this.state;

    if (!hasError) {
      return this.props.children;
    }

    const isDevelopment = import.meta.env?.DEV;

    const errorMessage =
      error?.message || "حدث خطأ غير متوقع";

    const errorStack = error?.stack || "";

    return (
      <div
        className="error-boundary-root"
        role="alert"
        aria-live="assertive"
        dir="rtl"
      >
        <div className="error-boundary-container">
          <div className="error-boundary-content">
            <div
              className="error-boundary-icon"
              aria-hidden="true"
            >
              <AlertTriangle size={56} />
            </div>

            <h1 className="error-boundary-title">
              عذرًا، حدث خطأ ما
            </h1>

            <p className="error-boundary-description">
              حدثت مشكلة غير متوقعة أثناء تشغيل الصفحة.
              يمكنك إعادة تحميل الصفحة والمحاولة مرة أخرى.
            </p>

            {isDevelopment && (
              <details className="error-boundary-details">
                <summary className="error-boundary-summary">
                  تفاصيل الخطأ (للاطلاع فقط)
                </summary>

                <pre className="error-boundary-stack">
                  {errorStack || "لا توجد تفاصيل إضافية"}
                </pre>

                {errorInfo?.componentStack && (
                  <pre className="error-boundary-component-stack">
                    {errorInfo.componentStack}
                  </pre>
                )}
              </details>
            )}

            <div className="error-boundary-actions">
              <button
                type="button"
                onClick={this.handleReload}
                className="error-boundary-btn error-boundary-btn-primary"
              >
                <RefreshCw
                  size={18}
                  aria-hidden="true"
                />
                إعادة تحميل الصفحة
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="error-boundary-btn error-boundary-btn-secondary"
              >
                <Home
                  size={18}
                  aria-hidden="true"
                />
                العودة للرئيسية
              </button>

              {isDevelopment && (
                <button
                  type="button"
                  onClick={this.handleReset}
                  className="error-boundary-btn error-boundary-btn-ghost"
                >
                  <RotateCcw
                    size={18}
                    aria-hidden="true"
                  />
                  إعادة المحاولة
                </button>
              )}
            </div>

            <div className="error-boundary-support">
              <p className="error-boundary-support-text">
                إذا استمرت المشكلة، يمكنك التواصل معنا
                مباشرة.
              </p>

              <a
                href="https://wa.me/201096295395"
                target="_blank"
                rel="noopener noreferrer"
                className="error-boundary-support-link"
              >
                تواصل عبر واتساب ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;