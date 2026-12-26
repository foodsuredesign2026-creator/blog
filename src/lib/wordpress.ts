const WP_API = process.env.WORDPRESS_API_URL || "https://flavorcatalyst.com/wp/wp-json/wp/v2";
export type WPPost = { id:number; slug:string; date:string; link:string; title:{rendered:string}; excerpt:{rendered:string}; content:{rendered:string}; _embedded?:{"wp:featuredmedia"?:Array<{source_url?:string;alt_text?:string}>;"wp:term"?:Array<Array<{id:number;name:string;slug:string}>>} };
export async function getBlogs(page=1,perPage=12) {
 const res=await fetch(`${WP_API}/posts?_embed&per_page=${perPage}&page=${Math.max(1,page)}&status=publish`,{next:{revalidate:300},headers:{Accept:"application/json"}});
 if(!res.ok) throw new Error(`WordPress API returned ${res.status}`);
 return {posts:await res.json() as WPPost[],totalPages:Number(res.headers.get("X-WP-TotalPages")||1),totalPosts:Number(res.headers.get("X-WP-Total")||0)};
}
export async function getBlogBySlug(slug:string):Promise<WPPost|null>{
 const res=await fetch(`${WP_API}/posts?slug=${encodeURIComponent(slug)}&_embed`,{next:{revalidate:300}});
 if(!res.ok) throw new Error(`WordPress API returned ${res.status}`);
 const posts=await res.json() as WPPost[]; return posts[0]??null;
}
export function stripHtml(s:string){return s.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ").replace(/&nbsp;/gi," ").replace(/&#8217;/g,"’").replace(/&#8216;/g,"‘").replace(/&#8220;/g,"“").replace(/&#8221;/g,"”").replace(/&amp;/g,"&").replace(/&#038;/g,"&").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();}
export function getFeaturedImage(p:WPPost){const m=p._embedded?.["wp:featuredmedia"]?.[0];return m?.source_url?{url:m.source_url,alt:m.alt_text||stripHtml(p.title.rendered)}:null;}
export function getCategory(p:WPPost){return p._embedded?.["wp:term"]?.[0]?.[0]?.name||"Insights";}
export function formatDate(s:string){return new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(s));}
