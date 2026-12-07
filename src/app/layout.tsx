import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Cabecalho } from "@/components/cabecalho";
import { I } from "@/components/icone";
import { Janelas } from "@/components/janelas";
import { LojaProvider } from "@/components/loja-provider";
import { Aviso } from "@/components/pecas";
import { modoDemonstracao } from "@/lib/catalogo";
import { loja } from "@/lib/loja";
import "./globals.css";

// Enquanto a loja for prévia, fica fora do Google. Para liberar: LOJA_PERMITIR_INDEXACAO=true
const indexar = process.env.LOJA_PERMITIR_INDEXACAO === "true";

export const metadata: Metadata = {
  title: { default: "Achados Direto · Da origem até você", template: "%s · Achados Direto" },
  description: "Conheça a Achados Direto. Moda, calçados e acessórios, da origem até você. Uma operação BTTIS.",
  robots: indexar ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#181815",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        <LojaProvider demonstracao={modoDemonstracao}>
          <a className="skip-link" href="#main">
            Pular para o conteúdo
          </a>
          <div className="announcement">
            <span>FRETE, SEGURO E IMPOSTOS INCLUÍDOS</span>
            <span className="announcement-divider">•</span>
            <span>ENTREGA INTERNACIONAL: 15 A 30 DIAS ÚTEIS</span>
          </div>
          <Cabecalho />

          <main id="main">{children}</main>

          <Rodape />

          <a
            className="floating-contact"
            href={loja.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale com a Achados Direto pelo WhatsApp"
          >
            <I nome="chat" />
            <span>WhatsApp</span>
          </a>
          <Aviso />
          <Janelas />
        </LojaProvider>
      </body>
    </html>
  );
}

function Rodape() {
  return (
    <footer>
      <div className="container footer-top">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span>
              ACHADOS <b>DIRETO</b>
            </span>
            <small>DA ORIGEM ATÉ VOCÊ</small>
          </Link>
          <p>
            Moda e acessórios.
            <br />
            Novas descobertas, todos os dias.
          </p>
          <span className="operation">
            Uma operação <strong>{loja.operacao}</strong>
            <br />
            CNPJ {loja.cnpj}
          </span>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/colecoes/todas">Todas as coleções</Link>
          <Link href="/colecoes/tenis">Tênis</Link>
          <Link href="/colecoes/bolsas">Bolsas</Link>
          <Link href="/colecoes/roupas">Roupas</Link>
          <Link href="/colecoes/promocoes">Promoções</Link>
        </div>
        <div>
          <h2>Informações</h2>
          <Link href="/sobre-a-loja">Sobre a Achados Direto</Link>
          <Link href="/envio">Envio e entrega</Link>
          <Link href="/reembolso">Trocas e reembolsos</Link>
          <Link href="/privacidade">Política de privacidade</Link>
          <Link href="/atendimento">Central de atendimento</Link>
        </div>
        <div className="footer-contact">
          <h2>Estamos por perto</h2>
          <a
            href={loja.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Conversar com a BTTIS no WhatsApp, número ${loja.telefone}`}
          >
            WhatsApp · {loja.telefone}
          </a>
          <a href={`mailto:${loja.email}`}>{loja.email}</a>
          <p>
            Acompanhamento do pedido
            <br />e atendimento por WhatsApp e e-mail.
          </p>
          <div className="delivery-small">
            <I nome="box" />
            <span>
              Entrega internacional
              <br />
              <strong>{loja.entrega}</strong>
            </span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Achados Direto · Operação BTTIS</p>
        {modoDemonstracao && <p>Prévia de layout · Imagens ilustrativas · Compras não habilitadas</p>}
      </div>
    </footer>
  );
}
