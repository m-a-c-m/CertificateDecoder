"use client";

import { useState } from "react";
import type * as Forge from "node-forge";
import { FiShield, FiAlertCircle } from "react-icons/fi";

interface Props { locale?: string; }

interface Parsed {
  subject: Record<string, string>;
  issuer: Record<string, string>;
  validFrom: string;
  validTo: string;
  daysRemaining: number;
  serial: string;
  sigAlg: string;
  keyType: string;
  keyBits?: number;
  sans: string[];
  sha256: string;
  selfSigned: boolean;
}

const FIELD_LABEL: Record<string, string> = { CN: "Common Name", O: "Organization", OU: "Org Unit", C: "Country", ST: "State", L: "Locality", E: "Email" };

export default function CertificateDecoder({ locale = "es" }: Props) {
  const isEs = locale === "es";
  const [pem, setPem] = useState("");
  const [data, setData] = useState<Parsed | null>(null);
  const [error, setError] = useState("");

  const decode = async () => {
    setError(""); setData(null);
    try {
      const forge = (await import("node-forge")).default;
      const cert = forge.pki.certificateFromPem(pem.trim());
      const attrs = (list: Forge.pki.CertificateField[]) => {
        const o: Record<string, string> = {};
        list.forEach((a) => { if (a.shortName && typeof a.value === "string") o[a.shortName] = a.value; });
        return o;
      };
      const der = forge.asn1.toDer(forge.pki.certificateToAsn1(cert)).getBytes();
      const sha256 = forge.md.sha256.create();
      sha256.update(der);
      const sanExt = cert.getExtension("subjectAltName") as { altNames?: { value: string }[] } | undefined;
      const pub = cert.publicKey as Forge.pki.rsa.PublicKey & { n?: { bitLength(): number } };
      const now = Date.now();
      setData({
        subject: attrs(cert.subject.attributes),
        issuer: attrs(cert.issuer.attributes),
        validFrom: cert.validity.notBefore.toISOString(),
        validTo: cert.validity.notAfter.toISOString(),
        daysRemaining: Math.floor((cert.validity.notAfter.getTime() - now) / 86400000),
        serial: cert.serialNumber,
        sigAlg: forge.pki.oids[cert.signatureOid] ?? cert.signatureOid,
        keyType: pub.n ? "RSA" : "EC/Other",
        keyBits: pub.n ? pub.n.bitLength() : undefined,
        sans: sanExt?.altNames?.map((a) => a.value) ?? [],
        sha256: sha256.digest().toHex().match(/.{2}/g)?.join(":").toUpperCase() ?? "",
        selfSigned: JSON.stringify(cert.subject.attributes) === JSON.stringify(cert.issuer.attributes),
      });
    } catch {
      setError(isEs ? "No se pudo leer el certificado. Pega un certificado válido en formato PEM (-----BEGIN CERTIFICATE-----)." : "Could not read the certificate. Paste a valid PEM certificate (-----BEGIN CERTIFICATE-----).");
    }
  };

  const fmt = (iso: string) => { try { return new Date(iso).toLocaleString(); } catch { return iso; } };

  const Block = ({ title, obj }: { title: string; obj: Record<string, string> }) => (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted/60">{title}</p>
      {Object.keys(obj).length === 0 ? <p className="text-xs text-text-muted/40">—</p> :
        Object.entries(obj).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 border-b border-border/10 py-1.5 last:border-0">
            <span className="text-xs text-text-muted">{FIELD_LABEL[k] ?? k}</span>
            <span className="break-all text-right text-xs text-text">{v}</span>
          </div>
        ))}
    </div>
  );

  return (
    <div className="space-y-4">
      <textarea value={pem} onChange={(e) => setPem(e.target.value)} placeholder={"-----BEGIN CERTIFICATE-----\nMIID...\n-----END CERTIFICATE-----"}
        className="h-40 w-full resize-none rounded-xl border border-border/30 bg-surface/60 p-3 font-mono text-xs text-text outline-none focus:border-primary/50" />
      <button onClick={decode} disabled={!pem.trim()} className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 disabled:opacity-40">
        <FiShield /> {isEs ? "Decodificar" : "Decode"}
      </button>

      {error && <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"><FiAlertCircle className="shrink-0" /> {error}</div>}

      {data && (
        <div className="space-y-4">
          <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${data.daysRemaining < 0 ? "border-red-500/30 bg-red-500/10 text-red-400" : data.daysRemaining < 30 ? "border-orange-500/30 bg-orange-500/10 text-orange-400" : "border-green-500/30 bg-green-500/10 text-green-400"}`}>
            {data.daysRemaining < 0 ? (isEs ? `✗ Caducado hace ${-data.daysRemaining} días` : `✗ Expired ${-data.daysRemaining} days ago`) : (isEs ? `✓ Válido · caduca en ${data.daysRemaining} días` : `✓ Valid · expires in ${data.daysRemaining} days`)}
            {data.selfSigned && <span className="ml-2 opacity-70">· {isEs ? "autofirmado" : "self-signed"}</span>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/20 bg-surface/30 p-4"><Block title={isEs ? "Sujeto" : "Subject"} obj={data.subject} /></div>
            <div className="rounded-xl border border-border/20 bg-surface/30 p-4"><Block title={isEs ? "Emisor" : "Issuer"} obj={data.issuer} /></div>
          </div>
          <div className="rounded-xl border border-border/20 bg-surface/30 p-4 space-y-1.5">
            {[
              [isEs ? "Válido desde" : "Valid from", fmt(data.validFrom)],
              [isEs ? "Válido hasta" : "Valid until", fmt(data.validTo)],
              [isEs ? "Número de serie" : "Serial number", data.serial],
              [isEs ? "Algoritmo de firma" : "Signature algorithm", data.sigAlg],
              [isEs ? "Clave pública" : "Public key", data.keyBits ? `${data.keyType} ${data.keyBits} bits` : data.keyType],
              ["SHA-256", data.sha256],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-border/10 py-1.5 last:border-0">
                <span className="shrink-0 text-xs text-text-muted">{k}</span>
                <span className="break-all text-right font-mono text-xs text-text">{v}</span>
              </div>
            ))}
          </div>
          {data.sans.length > 0 && (
            <div className="rounded-xl border border-border/20 bg-surface/30 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted/60">{isEs ? "Dominios (SAN)" : "Domains (SAN)"}</p>
              <div className="flex flex-wrap gap-1.5">
                {data.sans.map((s) => <span key={s} className="rounded-md border border-border/20 bg-surface/40 px-2 py-0.5 font-mono text-xs text-text-muted">{s}</span>)}
              </div>
            </div>
          )}
          <p className="text-xs text-text-muted/40">{isEs ? "El certificado se analiza en tu navegador. No se sube nada." : "The certificate is parsed in your browser. Nothing is uploaded."}</p>
        </div>
      )}
    </div>
  );
}
