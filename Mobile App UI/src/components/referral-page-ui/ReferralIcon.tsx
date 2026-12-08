import AppIcon from "../AppIcon";
export default function ReferralIcon({name,size=20}:{name:"arrow"|"check"|"cap"|"chat"|"shield"|"clock"|"link";size?:number}){
 const names={arrow:"arrow-right",check:"check",cap:"graduation-cap",chat:"comment-dots",shield:"shield-halved",clock:"clock",link:"link"};
 return <AppIcon name={names[name]} style={{fontSize:size,width:size,height:size}}/>;
}
