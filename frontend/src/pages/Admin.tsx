import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { marcas } from "../data/marcas";
import { preco, type Produto } from "../services/api";
import { urlApi } from "../services/configuracao";
const enviar = (url: string, method: string, corpo?: unknown) =>
  fetch(urlApi(`/api/admin${url}`), {
    method,
    headers: { "Content-Type": "application/json" },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });

// "1.499,90" -> 149990
function centavos(texto: string) {
  const t = texto.trim();
  if (!/^(\d+|\d{1,3}(\.\d{3})+)(,\d{1,2})?$/.test(t)) return null;
  return Math.round(Number(t.replace(/\./g, "").replace(",", ".")) * 100);
}

export default function Admin() {
  const [produtos, setProdutos] = useState<Produto[]>();
  const [logado, setLogado] = useState<boolean>();
  const [editando, setEditando] = useState<Produto | null>(null);
  const [versao, setVersao] = useState(0); // limpa o formulário depois de salvar
  const [aviso, setAviso] = useState("");

  async function carregar() {
    const r = await enviar("/produtos", "GET");
    if (r.status === 401) return setLogado(false);
    if (!r.ok) throw new Error();
    setProdutos(await r.json());
    setLogado(true);
  }
  const falhou = () => setAviso("Sem conexão com o servidor.");
  useEffect(() => {
    carregar().catch(falhou);
  }, []);

  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = await enviar(
      "/login",
      "POST",
      Object.fromEntries(new FormData(e.currentTarget)),
    );
    setAviso(r.ok ? "" : ((await r.json()) as { erro: string }).erro);
    if (r.ok) await carregar();
  }

  async function concluir(r: Response, texto: string) {
    if (r.status === 401) {
      setLogado(false);
      return setAviso("Sua sessão expirou. Entre de novo.");
    }
    if (!r.ok) return setAviso(((await r.json()) as { erro: string }).erro);
    setAviso(texto);
    setEditando(null);
    setVersao((v) => v + 1);
    await carregar();
  }

  async function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    const valor = centavos(f.preco);
    if (valor === null)
      return setAviso("Preço inválido. Use, por exemplo, 1.499,90");
    const corpo = {
      nome: f.nome,
      marca: f.marca,
      categoria: f.categoria,
      descricao: f.descricao,
      preco_centavos: valor,
      estoque: Number(f.estoque),
    };
    const r = await enviar(
      editando ? `/produtos/${editando.id}` : "/produtos",
      editando ? "PUT" : "POST",
      corpo,
    );
    await concluir(r, "Produto salvo.");
  }

  return (
    <main className="admin">
      <nav>
        <Link className="logo" to="/">
          Incell
        </Link>
        <Link to="/">Ver loja</Link>
        {logado && (
          <button
            className="remover"
            onClick={async () => {
              await enviar("/sair", "POST");
              setLogado(false);
              setProdutos(undefined);
              setAviso("");
            }}
          >
            Sair
          </button>
        )}
      </nav>
      <section>
        <h1>Administração</h1>
        <p role="status">{aviso}</p>
        {logado === false && (
          <form onSubmit={(e) => entrar(e).catch(falhou)}>
            <label>
              E-mail
              <input
                name="email"
                type="email"
                required
                autoComplete="username"
              />
            </label>
            <label>
              Senha
              <input
                name="senha"
                type="password"
                required
                autoComplete="current-password"
              />
            </label>
            <button className="acao">Entrar</button>
          </form>
        )}
        {logado && (
          <>
            <h2>{editando ? `Editando: ${editando.nome}` : "Novo produto"}</h2>
            <form
              key={`${editando?.id}-${versao}`}
              onSubmit={(e) => salvar(e).catch(falhou)}
            >
              <label>
                Nome
                <input
                  name="nome"
                  required
                  maxLength={120}
                  defaultValue={editando?.nome}
                />
              </label>
              <label>
                Marca
                <select
                  name="marca"
                  required
                  defaultValue={editando?.marca ?? ""}
                >
                  <option value="" disabled>
                    Escolha
                  </option>
                  {[
                    ...new Set([
                      ...marcas,
                      ...(produtos?.map((p) => p.marca) ?? []),
                      "Outra",
                    ]),
                  ].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label>
                Categoria
                <select
                  name="categoria"
                  defaultValue={editando?.categoria ?? "celular"}
                >
                  <option value="celular">Celular</option>
                  <option value="acessorio">Acessório</option>
                </select>
              </label>
              <label>
                Preço (R$)
                <input
                  name="preco"
                  required
                  inputMode="decimal"
                  defaultValue={
                    editando
                      ? (editando.preco_centavos / 100)
                          .toFixed(2)
                          .replace(".", ",")
                      : ""
                  }
                />
              </label>
              <label>
                Estoque
                <input
                  name="estoque"
                  type="number"
                  min="0"
                  step="1"
                  required
                  defaultValue={editando?.estoque ?? 0}
                />
              </label>
              <label>
                Descrição
                <textarea
                  name="descricao"
                  maxLength={2000}
                  rows={3}
                  defaultValue={editando?.descricao}
                />
              </label>
              <button className="acao">Salvar</button>
              {editando && (
                <button
                  type="button"
                  className="remover"
                  onClick={() => setEditando(null)}
                >
                  Cancelar
                </button>
              )}
            </form>
            <ul className="linhas">
              {produtos?.map((p) => (
                <li key={p.id}>
                  <strong>{p.nome}</strong>
                  <span>{preco(p.preco_centavos)}</span>
                  <span>Estoque: {p.estoque}</span>
                  <button
                    className="remover"
                    onClick={() => {
                      setEditando(p);
                      document.getElementById("site")?.scrollTo({ top: 0 });
                    }}
                  >
                    Editar
                  </button>
                  <ExcluirBotao
                    onConfirmar={() =>
                      enviar(`/produtos/${p.id}`, "DELETE")
                        .then((r) => concluir(r, "Produto excluído."))
                        .catch(falhou)
                    }
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}

function ExcluirBotao({ onConfirmar }: { onConfirmar: () => void }) {
  const [certeza, setCerteza] = useState(false);
  return (
    <button
      className="remover"
      onClick={() => (certeza ? onConfirmar() : setCerteza(true))}
      onBlur={() => setCerteza(false)}
    >
      {certeza ? "Confirmar exclusão" : "Excluir"}
    </button>
  );
}
