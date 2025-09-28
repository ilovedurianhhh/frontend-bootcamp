import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

type Entry = {
  API: string;
  Description: string;
  Link: string;
  Category: string;
  HTTPS: boolean;
  Cors: string;
};
type ApiResponse = { count: number; entries: Entry[] };

const PAGE_SIZE = 12;

// Mock数据保持不变
const mockData = {
  count: 12,
  entries: [
    { API: "GitHub", Description: "Make use of user and repository information", Link: "https://docs.github.com/en/rest", Category: "Development", HTTPS: true, Cors: "yes" },
    { API: "JSONPlaceholder", Description: "Fake REST API for testing and prototyping", Link: "https://jsonplaceholder.typicode.com/", Category: "Development", HTTPS: true, Cors: "yes" },
    { API: "OpenWeatherMap", Description: "Weather data including current weather, forecasts, and historical data", Link: "https://openweathermap.org/api", Category: "Weather", HTTPS: true, Cors: "yes" },
    { API: "REST Countries", Description: "Get information about countries via a RESTful API", Link: "https://restcountries.com/", Category: "Government", HTTPS: true, Cors: "yes" },
    { API: "Cat Facts", Description: "Daily cat facts", Link: "https://catfact.ninja/", Category: "Animals", HTTPS: true, Cors: "yes" },
    { API: "Dog API", Description: "The internet's biggest collection of open source dog pictures", Link: "https://dog.ceo/dog-api/", Category: "Animals", HTTPS: true, Cors: "yes" },
    { API: "Random User Generator", Description: "Generate random user data", Link: "https://randomuser.me/", Category: "Development", HTTPS: true, Cors: "yes" },
    { API: "Quotes API", Description: "Famous quotes", Link: "https://quotable.io/", Category: "Text", HTTPS: true, Cors: "yes" },
    { API: "News API", Description: "Locate articles and breaking news headlines from news sources and blogs", Link: "https://newsapi.org/", Category: "News", HTTPS: true, Cors: "yes" },
    { API: "CoinGecko", Description: "Cryptocurrency data", Link: "https://www.coingecko.com/en/api", Category: "Cryptocurrency", HTTPS: true, Cors: "yes" },
    { API: "Spotify Web API", Description: "Access to Spotify's music catalog and user data", Link: "https://developer.spotify.com/documentation/web-api/", Category: "Music", HTTPS: true, Cors: "yes" },
    { API: "NASA API", Description: "NASA data, including imagery", Link: "https://api.nasa.gov/", Category: "Science", HTTPS: true, Cors: "yes" }
  ]
};

export default function ApiList() {
  const [q, setQ] = useState("");             // 搜索关键字
  const [page, setPage] = useState(1);        // 当前页

  // 使用 useQuery 替换原有的 useEffect + useState 逻辑
  const { data, isLoading: loading, error } = useQuery({
    queryKey: ["public-apis"],
    queryFn: async (): Promise<Entry[]> => {
      // 模拟API请求，实际项目中这里会是真实的fetch调用
      // const r = await fetch("https://api.publicapis.org/entries");
      // if (!r.ok) throw new Error(`HTTP ${r.status}`);
      // const json: ApiResponse = await r.json();
      // return json.entries || [];
      
      // 现在使用模拟数据
      await new Promise(resolve => setTimeout(resolve, 500)); // 模拟网络延迟
      return mockData.entries || [];
    },
  });

  // 关键词过滤（API 名/描述/分类）
  const filtered = useMemo(() => {
    if (!data) return [];
    const k = q.trim().toLowerCase();
    if (!k) return data;
    return data.filter(e =>
      e.API.toLowerCase().includes(k) ||
      e.Description.toLowerCase().includes(k) ||
      e.Category.toLowerCase().includes(k)
    );
  }, [data, q]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const start = (pageSafe - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  // 搜索重置到第1页
  useMemo(() => { setPage(1); }, [q]);

  if (loading) return <SkeletonList />;
  if (error) return <ErrorView message={error instanceof Error ? error.message : "未知错误"} onRetry={() => location.reload()} />;
  if (!data) return null;
  if (total === 0) return <EmptyView tip={`没有找到和 "${q}" 相关的 API`} />;

  return (
    <section aria-labelledby="apis-title" style={{padding: "20px 0"}}>
      <h2 id="apis-title">Public APIs 列表</h2>

      <div style={{display:"flex", gap:12, alignItems:"center", marginBottom:12}}>
        <input
          aria-label="搜索"
          placeholder="按名称/描述/分类搜索…"
          value={q}
          onChange={(e)=> setQ(e.target.value)}
          style={{padding:"8px 12px", border:"1px solid #e5e7eb", borderRadius:10, flex: "0 1 360px"}}
        />
        <span style={{color:"#6b7280"}}>共 {total} 条</span>
      </div>

      <ul className="grid" style={{listStyle:"none", padding:0, margin:0}}>
        {pageItems.map((e)=>(
          <li key={e.API + e.Link} className="card">
            <h3>{e.API}</h3>
            <p className="meta">{e.Description}</p>
            <p className="meta">分类：{e.Category} · HTTPS：{e.HTTPS ? "是":"否"}</p>
            <a className="btn" href={e.Link} target="_blank" rel="noreferrer" aria-label={`打开 ${e.API}`}>打开</a>
          </li>
        ))}
      </ul>

      <Pager page={pageSafe} total={totalPages} onChange={setPage}/>
    </section>
  );
}

/** 分页器 */
function Pager({ page, total, onChange }: { page:number; total:number; onChange:(p:number)=>void }) {
  return (
    <nav aria-label="分页" style={{display:"flex", gap:8, marginTop:16}}>
      <button className="btn" disabled={page<=1} onClick={()=> onChange(page-1)}>上一页</button>
      <span style={{alignSelf:"center"}}>{page} / {total}</span>
      <button className="btn" disabled={page>=total} onClick={()=> onChange(page+1)}>下一页</button>
    </nav>
  );
}

/** 骨架屏 */
function SkeletonList() {
  return (
    <div>
      <h2>Public APIs 列表</h2>
      <ul className="grid" style={{listStyle:"none", padding:0, margin:0}}>
        {Array.from({length:12}).map((_,i)=>(
          <li key={i} className="card">
            <div className="cover" style={{background:"#eef2ff"}}/>
            <div className="meta" style={{height:18, background:"#f3f4f6", borderRadius:8}}/>
            <div className="meta" style={{height:18, background:"#f3f4f6", borderRadius:8}}/>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 错误视图 */
function ErrorView({message, onRetry}:{message:string; onRetry: ()=>void}) {
  return (
    <div role="alert" style={{border:"1px solid #fecaca", background:"#fef2f2", padding:12, borderRadius:10}}>
      <p style={{color:"#b91c1c"}}>请求失败：{message}</p>
      <button className="btn" onClick={onRetry}>重试</button>
    </div>
  );
}

/** 空态视图 */
function EmptyView({tip}:{tip:string}) {
  return (
    <div style={{border:"1px dashed #e5e7eb", padding:12, borderRadius:10}}>
      <p className="meta">{tip}</p>
    </div>
  );
}
