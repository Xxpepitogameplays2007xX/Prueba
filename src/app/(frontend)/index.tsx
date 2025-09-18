import { useEffect, useState } from 'react';

export default function Home() {
  const [header, setHeader] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/header')
      .then(res => res.json())
      .then(data => setHeader(data.docs[0]));
  }, []);

  if (!header) return <p>Cargando...</p>;

  return (
    <header>
      <img src={header.logo?.url} alt="Logo" width={120} />
      <nav>
        {header.menu?.map((item: any, i: number) => (
          <a key={i} href={item.url}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}
