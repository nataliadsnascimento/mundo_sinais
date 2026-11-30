import React from 'react';
import {Sign} from '../../types';
import {PLAYER_ORIGIN,PLAYER_URL,DICTIONARY_URL,resolveGloss,command,playingState} from '../../utils/vlibras';
import Icon from '../Icon';

type Status='dictionary'|'loading'|'idle'|'starting'|'playing'|'paused'|'error';
interface Props{sign:Sign;speed:number;onReady:()=>void;onError:()=>void;}
interface State{gloss:string|null;status:Status;speed:number;avatar:string;error:string;}
export default class VLibrasPlayer extends React.Component<Props,State>{
 state:State={gloss:null,status:'dictionary',speed:this.props.speed,avatar:'hosana',error:''};
 iframe:HTMLIFrameElement|null=null;
 ready=false;started=false;requested=false;finished=false;live=false;timer:number|undefined;
 send=(method:string,params?:string|number)=>this.iframe?.contentWindow?.postMessage(command(method,params),PLAYER_ORIGIN);
 clear=()=>window.clearTimeout(this.timer);
 fail=(error:string)=>{this.clear();this.requested=false;this.ready=false;if(this.live)this.setState({error,status:'error'});};
 wait=(message:string,ms:number)=>{this.clear();this.timer=window.setTimeout(()=>this.fail(message),ms);};
 componentDidMount(){this.live=true;window.addEventListener('message',this.receive);resolveGloss(this.props.sign).then(gloss=>{if(!this.live)return;if(!gloss){this.fail('Sinal não encontrado no dicionário VLibras.');return;}this.setState({gloss,status:'loading'});this.wait('O avatar não carregou. Verifique a internet ou o WebGL.',60000);}).catch(()=>{if(this.live)this.fail('Não foi possível consultar o dicionário VLibras.');});}
 componentWillUnmount(){this.live=false;window.removeEventListener('message',this.receive);this.clear();this.send('stopAll');}
 receive=(e:MessageEvent)=>{
  if(e.origin!==PLAYER_ORIGIN||e.source!==this.iframe?.contentWindow||e.data?.type!=='unity_event')return;
  if(e.data.event==='on_load_player'&&!this.ready){this.clear();this.ready=true;this.send('setBaseUrl',DICTIONARY_URL);this.send('setSubtitlesState',0);this.send('Change',this.state.avatar);this.send('setSlider',this.state.speed);this.setState({status:'idle'});return;}
  if(!this.ready||!this.requested)return;
  if(e.data.event==='on_playing_state_change'){
   const s=playingState(e.data.data);if(!s)return;
   if(s.paused){this.clear();this.setState({status:'paused'});return;}
   if(s.playing&&!s.loading){if(!this.started){this.started=true;this.wait('A reprodução não terminou. Tente novamente.',60000);}this.setState({status:'playing'});return;}
   if(!s.playing&&!s.loading&&this.started){this.clear();this.requested=false;this.setState({status:'idle'});if(!this.finished){this.finished=true;this.props.onReady();}}
  }
 };
 play=(restart=false)=>{const {status,gloss,speed}=this.state;if(!this.ready||!gloss)return;if(status==='paused'&&!restart){this.send('setPauseState',0);this.wait('A reprodução não voltou. Repita o sinal.',60000);this.setState({status:'playing'});return;}this.started=false;this.requested=true;this.send('setSubtitlesState',0);this.send('setSlider',speed);this.send('playNow',gloss);this.setState({status:'starting'});this.wait('O sinal não começou. Tente outra fonte.',25000);};
 render(){const {gloss,status,speed,avatar,error}=this.state;const active=['idle','playing','paused','starting'].includes(status);return <div className="vl-player" aria-label="Avatar 3D do VLibras">
   <div className="vl-stage">
     {gloss&&status!=='error'&&<iframe ref={el=>{this.iframe=el;}} src={PLAYER_URL} title="Avatar 3D VLibras, sem legendas" sandbox="allow-scripts allow-same-origin allow-pointer-lock" tabIndex={-1} style={{visibility:active?'visible':'hidden'}}/>}
     {!active&&<div className="vl-message" role="status"><Icon name={status==='error'?'hand':'eye'} size={40}/><strong>{status==='dictionary'?'Consultando sinais…':status==='loading'?'Carregando avatar 3D…':error}</strong>{status==='error'&&<button className="secondary small" onClick={this.props.onError}>Usar outra fonte</button>}</div>}
     {status==='starting'&&<span className="vl-loading" role="status">Carregando sinal…</span>}
   </div>
   <div className="player-controls">
     <button className="icon-btn" disabled={!active||status==='starting'} aria-label={status==='playing'?'Pausar':'Reproduzir sinal'} onClick={()=>{if(status==='playing'){this.send('setPauseState',1);this.clear();this.setState({status:'paused'});}else this.play();}}><Icon name={status==='playing'?'pause':'play'}/></button>
     <button className="icon-btn" disabled={!active||status==='starting'} aria-label="Repetir sinal" onClick={()=>this.play(true)}><Icon name="repeat"/></button>
     <label className="speed">Velocidade <select value={speed} onChange={e=>{const n=Number(e.target.value);this.setState({speed:n});if(this.ready)this.send('setSlider',n);}}><option value={0.5}>0,5×</option><option value={0.75}>0,75×</option><option value={1}>1×</option></select></label>
     <label className="speed">Avatar <select disabled={status==='playing'||status==='starting'||status==='paused'} value={avatar} onChange={e=>{const next=e.target.value;this.setState({avatar:next});if(this.ready)this.send('Change',next);}}><option value="hosana">Hosana</option><option value="icaro">Ícaro</option><option value="guga">Guga</option></select></label>
   </div><small className="reference-status">VLibras • animação do dicionário • revisão pedagógica local pendente</small>
 </div>;}
}
