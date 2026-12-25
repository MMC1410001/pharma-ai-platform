export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const identity = searchParams.get('identity') ?? `user-${Math.random().toString(36).substring(2, 9)}`;
  const room = searchParams.get('room') ?? 'healthcare-room-6637';
  const name = searchParams.get('name') ?? 'User';

  //const res = await fetch(`http://localhost:8082/getToken?identity=${identity}&room=${room}&name=${name}`);
  const res = await fetch(`https://api.example.com/getToken?identity=${identity}&room=${room}&name=${name}`);
  
  const data = await res.json();

  return new Response(JSON.stringify({ token: data.token, identity, room }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
