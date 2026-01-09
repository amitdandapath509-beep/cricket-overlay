
const API_KEY = "488380ed57msh4a8fdcf9cd949a3p1e1320jsn8f16f120e737";
const API_URL = "https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live";

async function fetchLiveMatch(){
 try{
  const res = await fetch(API_URL,{
    headers:{
      "X-RapidAPI-Key":API_KEY,
      "X-RapidAPI-Host":"cricbuzz-cricket.p.rapidapi.com"
    }
  });
  const data = await res.json();
  const match=data?.typeMatches?.[0]?.seriesMatches?.[0]?.seriesAdWrapper?.matches?.[0];
  if(!match||!match.matchScore)return;
  const inn=match.matchScore.team1Score?.inngs1;
  if(!inn)return;
  document.getElementById("score").innerText=inn.runs+"/"+inn.wkts;
  document.getElementById("overs").innerText="Overs: "+inn.overs;
  document.getElementById("batsman").innerText=match.matchScore.batsmanStriker?.batName||"--";
  document.getElementById("bowler").innerText=match.matchScore.bowlerStriker?.bowlName||"--";
  document.getElementById("analysisText").innerText="Live score updating automatically";
  document.getElementById("commentary").innerText="LIVE • Commentary & stats only";
 }catch(e){console.log(e);}
}
fetchLiveMatch();
setInterval(fetchLiveMatch,10000);
