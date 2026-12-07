"use client";
import { useRef, useState, type ChangeEvent } from "react";
import AppIcon from "../../AppIcon";
import { useFlowData } from "../../../app/app-v3/flow-runtime";
import s from "./profile-photo.module.css";

export async function prepareProfilePhoto(file:File):Promise<string>{
 if(!["image/jpeg","image/png","image/webp"].includes(file.type))throw new Error("Choose a JPG, PNG or WebP image.");
 if(file.size>5*1024*1024)throw new Error("Choose a photo smaller than 5 MB.");
 const url=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=url;
  await new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error("This image could not be opened. Try another photo."));});
  const canvas=document.createElement("canvas");canvas.width=256;canvas.height=256;
  const context=canvas.getContext("2d");if(!context)throw new Error("Photo editing is unavailable. Please try again.");
  const side=Math.min(image.naturalWidth,image.naturalHeight);
  if(!side)throw new Error("Choose a valid image.");
  context.fillStyle="#fff";context.fillRect(0,0,256,256);
  context.drawImage(image,(image.naturalWidth-side)/2,(image.naturalHeight-side)/2,side,side,0,0,256,256);
  return canvas.toDataURL("image/jpeg",.85);
 }finally{URL.revokeObjectURL(url);}
}
export function ProfileAvatar(){
 const {data}=useFlowData();
 const initials=(data.profileName||"Ambassador").trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase();
 return data.profilePhoto?<img className={s.photo} src={data.profilePhoto} alt="Your profile photo"/>:<span className={s.initials} role="img" aria-label="Profile initials">{initials}</span>;
}
export default function ProfilePhoto(){
 const {data,setValue}=useFlowData();const input=useRef<HTMLInputElement>(null);
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 const choose=async(event:ChangeEvent<HTMLInputElement>)=>{
  const file=event.target.files?.[0];event.target.value="";if(!file)return;
  setBusy(true);setError("");
  try{const photo=await prepareProfilePhoto(file);setValue("profilePhoto",photo);}catch(cause){setError(cause instanceof Error?cause.message:"Could not load your photo.");}finally{setBusy(false);}
 };
 return <section className={s.editor} aria-label="Profile photo settings">
  <div className={s.preview}><ProfileAvatar/></div>
  <div className={s.controls}><strong>Profile photo</strong><p>JPG, PNG or WebP · up to 5 MB</p><div className={s.actions}><button type="button" disabled={busy} onClick={()=>input.current?.click()}><AppIcon name="pen"/>{busy?"Preparing…":data.profilePhoto?"Change photo":"Add photo"}</button>{data.profilePhoto&&<button type="button" disabled={busy} onClick={()=>{setValue("profilePhoto","");setError("");}}>Remove</button>}</div></div>
  <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose profile photo" className={s.file} onChange={choose}/>
  {error&&<p className={s.error} role="alert">{error}</p>}
 </section>;
}
