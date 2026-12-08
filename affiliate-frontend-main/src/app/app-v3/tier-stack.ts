/** All cards share one release boundary, preserving every tier header at the end. */
export function tierStackOffsets(tops:number[], heights:number[], listTop:number, listBottom:number, pinTop:number, step=54):number[]{
 if(!tops.length)return [];
 const stackHeight=Math.max(...heights.map((height,index)=>height+index*step));
 const anchor=Math.min(pinTop,listBottom-stackHeight);
 return tops.map((top,index)=>Math.max(0,anchor+index*step-listTop-top));
}
