// Mostra a versão da tela feita para celular (m-*.jpg, sem o menu lateral) em telas pequenas.
export default function Pic({ src, alt, ...rest }) {
  const mobile = src.replace('/img/', '/img/m-')
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={mobile} width="1200" height="918" />
      <img src={src} width="1500" height="918" alt={alt} {...rest} />
    </picture>
  )
}
