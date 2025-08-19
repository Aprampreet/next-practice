import SignIn from "../components/sign-in";

export default async function SSRjoke(){
    const res = await fetch("https://official-joke-api.appspot.com/random_joke",{
        cache:'no-store',
    })
    const data = await res.json();
    return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Server-Side Joke</h1>
      <p>{data.setup} - {data.punchline}</p>

      <div>
        
      </div>
    </div>
  );

}