import React, { ErrorInfo, ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  declare props: Props;
  declare state: State;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Quiz App:', error, errorInfo);
  }

  handleReload = () => {
    try {
      localStorage.clear();
    } catch (e) {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF7ED] text-[#2B160F] flex items-center justify-center p-4 font-sans text-center">
          <div className="max-w-md w-full bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="w-14 h-14 bg-orange-100 text-[#F05A28] rounded-2xl flex items-center justify-center mx-auto shadow-xs">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-black text-[#2B160F] font-poppins">Ops! Algo inesperado aconteceu.</h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
              Não se preocupe, seus dados estão seguros. Clique no botão abaixo para recarregar a página e continuar seu plano.
            </p>
            <button
              onClick={this.handleReload}
              className="w-full py-3.5 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer font-poppins uppercase tracking-wider"
            >
              <RefreshCw className="w-4 h-4" />
              <span>RECARREGAR PÁGINA</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
