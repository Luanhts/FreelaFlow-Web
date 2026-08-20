export default function SignIn() {
  return (
    <div className="flex flex-col space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Acesse sua conta
        </h1>
        <p className="text-sm text-slate-400">
          Informe seu e-mail e senha para continuar
        </p>
      </div>

      {/* Formulário */}
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            E-mail
          </label>
          <input
            type="email"
            placeholder="nome@exemplo.com"
            className="w-full rounded-lg border border-white/10 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-200">
              Senha
            </label>
            <a
              href="#"
              className="text-xs text-indigo-400 transition-colors hover:text-indigo-300"
            >
              Esqueceu a senha?
            </a>
          </div>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-white/10 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
        >
          Entrar
        </button>
      </form>

      {/* Divisor */}
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-white/10" />
        <span className="absolute bg-slate-900/60 px-2 text-xs uppercase text-slate-500 backdrop-blur-xl">
          ou
        </span>
      </div>

      {/* Footer / Alternativa */}
      <p className="text-center text-sm text-slate-400">
        Não tem uma conta?{" "}
        <a
          href="/register"
          className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          Criar conta
        </a>
      </p>
    </div>
  );
}
