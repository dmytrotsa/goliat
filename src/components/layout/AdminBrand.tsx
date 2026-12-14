import Image from 'next/image'

export function Logo() {
  return <Image src="/assets/logo.png" width={220} height={73} alt="Goliat Advice" style={{ background: '#181818', objectFit: 'contain' }} />
}

export function Icon() {
  return <Image src="/assets/logo.png" width={60} height={24} alt="Goliat Advice" style={{ background: '#181818', objectFit: 'contain' }} />
}
