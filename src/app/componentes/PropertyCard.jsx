import Link from "next/link";
import ImageCarousel from "./ImageCarousel";
import StyledLink from "./StyledLink";
import Button from "./Button";

const TIPO_LABELS = {
  venta: "Venta",
  alquiler: "Alquiler",
  fondo_comercio: "Fondo de comercio",
};

function TipoBadge({ propiedad }) {
  const tipo = propiedad.tipoOperacion?.toLowerCase();
  const label = TIPO_LABELS[tipo] ?? (propiedad.enVenta ? "Venta" : "Alquiler");
  const isVenta = tipo === "venta" || propiedad.enVenta === true;

  return (
    <span
      className={`absolute top-3 left-3 z-10 px-2 py-1 text-[11px] font-semibold tracking-wide rounded-md backdrop-blur-md ${
        isVenta
          ? "bg-[#1f6fa8]/90 text-white"
          : tipo === "fondo_comercio"
          ? "bg-[#57534e]/85 text-white"
          : "bg-[#0f1e2e]/80 text-white"
      }`}
    >
      {label}
    </span>
  );
}

function PriceDisplay({ propiedad }) {
  const hasARG = propiedad.precioARG && propiedad.precioARG > 0;
  const hasDOL = propiedad.precioDOL && propiedad.precioDOL > 0;
  const hasLegacy = propiedad.precio && propiedad.precio > 0;

  if (!hasARG && !hasDOL && !hasLegacy) {
    return <p className="price-tag text-[#78716c] italic">Consultar precio</p>;
  }

  return (
    <div className="space-y-0.5">
      {hasARG && (
        <p className="price-tag">
          ${propiedad.precioARG.toLocaleString("es-AR")}{" "}
          <span className="text-xs font-normal text-[#78716c]">ARS</span>
        </p>
      )}
      {hasDOL && (
        <p className="price-tag">
          U$S {propiedad.precioDOL.toLocaleString("es-AR")}{" "}
          <span className="text-xs font-normal text-[#78716c]">USD</span>
        </p>
      )}
      {hasLegacy && !hasARG && !hasDOL && (
        <p className="price-tag">${propiedad.precio.toLocaleString("es-AR")}</p>
      )}
    </div>
  );
}

function PropertyFeatures({ propiedad }) {
  const features = [];
  if (propiedad.habitaciones > 0)
    features.push(`${propiedad.habitaciones} hab.`);
  if (propiedad.banos > 0)
    features.push(`${propiedad.banos} baño${propiedad.banos !== 1 ? "s" : ""}`);
  if (propiedad.superficie > 0)
    features.push(`${propiedad.superficie} m²`);
  if (propiedad.garage)
    features.push("Garage");

  if (features.length === 0) return null;

  return (
    <p className="mt-auto pt-4 text-xs text-[#57534e] font-body border-t border-[#efe9e0] flex flex-wrap gap-x-2 [font-variant-numeric:tabular-nums]">
      {features.map((f, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span className="text-[#c8bfb2]">·</span>}
          {f}
        </span>
      ))}
    </p>
  );
}

export default function PropertyCard({
  propiedad,
  currentIndex,
  onPrevImage,
  onNextImage,
  images,
  token,
  onDelete,
  onToggleDestacada,
  priority = false,
}) {
  return (
    <article className="property-card">
      {/* Imagen */}
      <Link href={`/propiedades/${propiedad._id}`} className="flex flex-1 flex-col relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6fa8] focus-visible:ring-inset rounded-2xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#e7e0d5]">
          <ImageCarousel
            images={images}
            currentIndex={currentIndex}
            onPrev={onPrevImage}
            onNext={onNextImage}
            altText={propiedad.titulo}
            priority={priority}
          />
          <TipoBadge propiedad={propiedad} />
          {propiedad.destacada && (
            <span className="absolute top-3 right-3 z-10 bg-white/90 text-[#1a2e44] text-[11px] font-semibold px-2 py-1 rounded-md backdrop-blur-md">
              Destacada
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs text-[#736b63] mb-1.5 font-body truncate">
            <span className="capitalize">{propiedad.tipo}</span> · {propiedad.ubicacion}
          </p>
          <h3 className="font-display text-[1.15rem] font-semibold text-[#1c1917] leading-snug line-clamp-2 mb-3">
            {propiedad.titulo}
          </h3>
          <PriceDisplay propiedad={propiedad} />
          <PropertyFeatures propiedad={propiedad} />
        </div>
      </Link>

      {/* Admin controls */}
      {token && onDelete && onToggleDestacada && (
        <div className="px-5 pb-5 flex flex-wrap gap-2 border-t border-[#e7e0d5] pt-3 mt-1">
          <StyledLink href={`/admin/editar/${propiedad._id}`} variant="blue" className="text-xs px-3 py-1.5">
            Editar
          </StyledLink>
          <Button onClick={() => onDelete?.(propiedad._id)} variant="danger" disabled={!onDelete} className="text-xs px-3 py-1.5">
            Eliminar
          </Button>
          <Button
            onClick={() => onToggleDestacada?.(propiedad._id, propiedad.destacada)}
            variant={propiedad.destacada ? "warning" : "success"}
            disabled={!onToggleDestacada}
            className="text-xs px-3 py-1.5"
          >
            {propiedad.destacada ? "Desmarcar" : "Destacar"}
          </Button>
        </div>
      )}
    </article>
  );
}
