import { memo } from "react";

const getFilterList = () => {
  const res: string[] = [];
  for (let i = 0; i < 10000; i++) {
    res.push(crypto.randomUUID())
  }
  return res
}
const LIST = getFilterList()
const Result = memo(({query}: {query: string}) => {
  const filterList = LIST.filter(v => v.includes(query)) 
  
  return <div>
    <p>result</p>
    <div>{filterList.map((v) => <div key={v}>{v}</div>)}</div>
  </div>
})

export default Result;