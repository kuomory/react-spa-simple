type CountViewerProps = {
    count: number
}

// コンポーネントの引数にはpropsオブジェクトが入る
// 親コンポーネントでこのコンポーネントを呼び出す際に
// <CountViewer count={123} /> のように呼び出すことで
// このコンポーネントで props.count に 123 が入る
export function CountViewer(props:CountViewerProps){
    const {count} = props;
    const ones = count % 10;
    const tens = Math.floor(count/10) % 10;
    const hundreds = Math.floor(count/100) % 10;
    return <div
        className="w-max bg-slate-600 p-2 flex gap-2"
    >
        <NumberViewer n={hundreds} />
        <NumberViewer n={tens} />
        <NumberViewer n={ones} />
    </div>
}

// -------------------------------------

type NumberViewerProps = {
    n:number    
}

function NumberViewer(props:NumberViewerProps){
    return <span
        className="bg-slate-900 text-white text-2xl px-2 font-bold"
    >
        {props.n}
    </span>
}