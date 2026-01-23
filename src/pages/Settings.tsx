/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unsafe-finally */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../contexts/useAuth";

type MeResponse = {
  id: number;
  name: string;
  email: string;
  created_at?: string;
};

function formatDate(value?: string) {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("pt-BR");
}

export default function Settings() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState<MeResponse | null>(null);

  // campos editáveis (mínimos do case)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // extras (mock visual)
  const [avatarUrl, setAvatarUrl] = useState(
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&q=80",
  );
  const [bio, setBio] = useState(
    "Desenvolvedor Full Stack apaixonado por tecnologia e inovação.",
  );

  // senha (opcional)
  const [newPassword, setNewPassword] = useState("");

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        const { data } = await api.get<MeResponse>("/users/me");
        if (!alive) return;
        setMe(data);
        setName(data.name);
        setEmail(data.email);
      } catch (e: any) {
        if (!alive) return;
        setErr(
          e?.response?.data?.message || "Não foi possível carregar seus dados.",
        );
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  async function handleSave() {
    setMsg(null);
    setErr(null);
    setSaving(true);

    try {
      // ✅ Atualiza nome/email (se o backend suportar)
      await api.put("/users/me", { name, email });

      // ✅ Atualiza senha (opcional — se o backend suportar)
      if (newPassword.trim().length >= 6) {
        await api.put("/users/me/password", { password: newPassword });
        setNewPassword("");
      }

      setMsg("Alterações salvas com sucesso!");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Erro ao salvar alterações.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <main className="section">
        <Link to="/my-posts" className="backlink">
          ← Voltar ao Dashboard
        </Link>

        <div className="settingsHead">
          <h1 className="settingsTitle">Configurações do Perfil</h1>
          <p className="settingsSub">Gerencie suas informações pessoais</p>
        </div>

        {loading ? (
          <p className="muted">Carregando...</p>
        ) : (
          <div className="settingsCard">
            {err && <div className="alert">{err}</div>}
            {msg && <div className="alert alert--ok">{msg}</div>}

            <div className="settingsAvatar">
              <img className="settingsAvatar__img" src={avatarUrl} alt="" />
            </div>

            <div className="field">
              <span className="field__label">Foto de Perfil</span>
              <input
                className="field__input"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="Cole a URL de uma imagem"
              />
              <span className="hint">
                Adicione uma imagem ou deixe em branco
              </span>
            </div>

            <div className="field">
              <span className="field__label">Nome Completo</span>
              <input
                className="field__input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                required
              />
            </div>

            <div className="field">
              <span className="field__label">Email</span>
              <input
                className="field__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </div>

            <div className="field">
              <span className="field__label">Bio</span>
              <textarea
                className="field__textarea settingsBio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={250}
              />
              <div className="formMeta">
                <span className="muted">{bio.length}/250 caracteres</span>
              </div>
            </div>

            <div className="dividerLine" />

            <h3 className="settingsMiniTitle">Informações da conta</h3>

            <div className="accountGrid">
              <div>
                <div className="muted">Tipo de conta</div>
                <div>Admin</div>
              </div>
              <div>
                <div className="muted">Membro desde</div>
                <div>{formatDate(me?.created_at)}</div>
              </div>
            </div>

            <div className="dividerLine" />

            <h3 className="settingsMiniTitle">Trocar senha</h3>
            <div className="field">
              <span className="field__label">Nova senha</span>
              <input
                className="field__input"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
              />
              <span className="hint">
                Se você não quiser trocar, deixe em branco.
              </span>
            </div>

            <button
              className="btn btn--primary btn--wide"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Salvando..." : "Salvar Alterações"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
