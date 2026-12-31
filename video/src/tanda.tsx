// Titik masuk terpisah: npx remotion still src/tanda.tsx Tanda out/tanda.png
// Gambarnya ditempel ke video lama lewat skrip/tanda.sh.
import { registerRoot, Still } from "remotion";
import { Tanda } from "./Teks";
import { useAsetDesa } from "./desa/useAsetDesa";

const Isi: React.FC = () => (useAsetDesa() ? <Tanda /> : null);
registerRoot(() => (
  <Still id="Tanda" component={Isi} width={1080} height={1920} />
));
