export default function LoadingAndError({ loading, error, loadingMessage = "Cargando...", errorClassName = "text-center text-red-600", loadingClassName = "text-center text-gray-600" }) {
    if (loading) {
      return <p className={loadingClassName}>{loadingMessage}</p>;
    }
    if (error) {
      return <p className={errorClassName}>{error}</p>;
    }
    return null;
  }