import { Slot } from 'expo-router';

export default function Layout() {
  return <Slot />;
  {/* Recado ao professor: Troquei o Stack por Slot. Pelo visto o erro de Boolean estava acontecendo com o <Stack>. Como o <Slot> renderiza a tela atual, e quando fui testar seguir normalmente as rotas para as outras telas, então assim deixei. */}
}