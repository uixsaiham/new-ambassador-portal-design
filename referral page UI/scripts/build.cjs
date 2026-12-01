const fs=require('node:fs/promises');
const path=require('node:path');
const postcss=require('postcss');
const tailwind=require('@tailwindcss/postcss');
async function build(){const root=path.resolve(__dirname,'..');const from=path.join(root,'styles.css');const result=await postcss([tailwind({base:root,optimize:true})]).process(await fs.readFile(from,'utf8'),{from,to:path.join(root,'tailwind.css')});await fs.writeFile(path.join(root,'tailwind.css'),result.css);}
module.exports=build;
if(require.main===module)build().catch(error=>{console.error(error);process.exitCode=1});
