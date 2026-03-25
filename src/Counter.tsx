import { useState } from "react"
import { CountViewer } from "./CountViewer";

export function Counter(){

    // 画面に使用する変数宣言 useState
    const [count,setCount] = useState(0);
    // count: 通称State。画面表示に使用するmutableな変数 (countという名前は自由)
    // setCount: 通称setState。Stateを変更するための関数 (setCountという名前は自由)

    // onClick時の関数を用意する
    function increment(){
        // Stateを変更する書き方① setCount(関数)
        // 関数の第一引数: 現在の変数の値
        // 関数の返却値: 変更後の変数の値
        setCount(current=>current+1)
    }

    // onClick時の関数を用意する
    function reset(){
        // Stateを変更する書き方② setCount(値)
        // 現在の値に関わらず、固定値に変更する場合このように書ける
        setCount(0)
    }

    return <div className="flex flex-col gap-4">
        <span>現在のカウント : <strong className="text-xl">{count}</strong></span>
        <div className="flex gap-2">
            <button onClick={reset}
                className="border border-fuchsia-500 text-fuchsia-500 rounded-md px-3 py-1 cursor-pointer"
            >リセット</button>
            <button onClick={increment}
                className="rounded-md px-3 py-1 bg-fuchsia-500 text-white cursor-pointer"
            >＋</button>
        </div>
        <CountViewer count={count}/>
    </div>
}

// Challenge: カウンターの値を減らす decrement ボタンを作ってみよう