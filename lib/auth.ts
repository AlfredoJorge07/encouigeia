
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "econuige_session";

function getSecretKey() {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET deve ter pelo menos 32 caracteres.");
  }

  return new TextEncoder().encode(secret);
}

export type SessaoUtilizador = {
  id_utilizador: number;
  nome: string;
  email: string;
  perfil: "ADMINISTRADOR" | "UTILIZADOR";
};

export async function criarSessao(utilizador: SessaoUtilizador) {
  const token = await new SignJWT({
    id_utilizador: utilizador.id_utilizador,
    nome: utilizador.nome,
    email: utilizador.email,
    perfil: utilizador.perfil,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function obterSessao(): Promise<SessaoUtilizador | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecretKey());

    if (
      typeof payload.id_utilizador !== "number" ||
      typeof payload.nome !== "string" ||
      typeof payload.email !== "string" ||
      (payload.perfil !== "ADMINISTRADOR" &&
        payload.perfil !== "UTILIZADOR")
    ) {
      return null;
    }

    return {
      id_utilizador: payload.id_utilizador,
      nome: payload.nome,
      email: payload.email,
      perfil: payload.perfil,
    };
  } catch {
    return null;
  }
}

export async function encerrarSessao() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
