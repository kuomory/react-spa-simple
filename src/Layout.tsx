import { Counter } from "./Counter";

// コンポーネント
// HTMLのような構文が書かれているこれを、JSX記法という
// JSXを返す関数のことを「コンポーネント」という
// つまり、Layout()関数はコンポーネントである
export function Layout(){
    return <div className="relative">
        <header className="bg-slate-100 fixed inset-0 w-full h-12 px-6 flex items-center shadow-lg">
            <span className="text-lg bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">react-spa-simple</span>
        </header>
        <main className="bg-slate-100 pt-16 px-6 pb-20">
            {/* Counterもコンポーネントである（Counter.tsxを参照） */}
            {/* JSXの中で、他のコンポーネントを以下のようにして呼び出すことができる */}
            <Counter/>
        </main>
        <footer className="px-6 py-4 text-white">
            <a 
                href="https://github.com/kuomory/react-spa-simple"
                target="_blank"
                className="underline"
            >https://github.com/kuomory/react-spa-simple</a>
        </footer>
    </div>
}