import React from 'react';
import {Composition} from 'remotion';
import {Reel, DURATION} from './Reel';
import {Autoridad, AUT_DURATION} from './Autoridad';
import {Dolor, DOLOR_DURATION} from './Dolor';
import {Voz, VOZ_DURATION} from './Voz';
import {Podcast, PODCAST_DURATION} from './Podcast';
import {Tres, TRES_DURATION} from './Tres';
import {VozDos, VOZ2_DURATION} from './VozDos';
import {Pizarra, PIZARRA_DURATION} from './Pizarra';
import {HistoriaEmpresas, HISTORIA_DURATION} from './HistoriaEmpresas';
import {Rutina, RUTINA_DURATION} from './Rutina';
import {RutinaLive, RUTINA_LIVE_DURATION} from './RutinaLive';
import {Romero, ROMERO_DURATION} from './Romero';
import {Cierre, CIERRE_DURATION} from './Cierre';
import {HistoriaLive, HLIVE_DURATION} from './HistoriaLive';
import {Semaforo, SEMAFORO_DURATION} from './Semaforo';
import {Revision, REVISION_DURATION} from './Revision';
import {Regulados, REGULADOS_DURATION} from './Regulados';
import {Bloqueo, BLOQUEO_DURATION} from './Bloqueo';
import {Capsula, CAPSULA_DURATION} from './Capsula';
import {OchoAnos, OCHO_DURATION} from './OchoAnos';
import {Compartir, COMPARTIR_DURATION} from './Compartir';
import {Helados, HELADOS_DURATION} from './Helados';
import {Botalon, BOTALON_DURATION} from './Botalon';
import {BotalonSaludo, BotalonTarjeta, SALUDO_DURATION} from './BotalonSaludo';
import {Baletas, BaletasTarjeta, BALETAS_DURATION} from './Baletas';
import {NoSeDice, NOSEDICE_DURATION} from './NoSeDice';
import {Primeros5, PRIMEROS5_DURATION} from './Primeros5';
import {Empresarias, EMPRESARIAS_DURATION} from './Empresarias';
import {Reglas, REGLAS_DURATION} from './Reglas';
import {Carniceria, CARNICERIA_DURATION} from './Carniceria';
import {AnoNuevo, ANONUEVO_DURATION} from './AnoNuevo';
export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Autoridad" component={Autoridad} durationInFrames={AUT_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Dolor" component={Dolor} durationInFrames={DOLOR_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Voz" component={Voz} durationInFrames={VOZ_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Podcast" component={Podcast} durationInFrames={PODCAST_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Tres" component={Tres} durationInFrames={TRES_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="VozDos" component={VozDos} durationInFrames={VOZ2_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Pizarra" component={Pizarra} durationInFrames={PIZARRA_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="HistoriaEmpresas" component={HistoriaEmpresas} durationInFrames={HISTORIA_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Rutina" component={Rutina} durationInFrames={RUTINA_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Romero" component={Romero} durationInFrames={ROMERO_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="RutinaLive" component={RutinaLive} durationInFrames={RUTINA_LIVE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Cierre" component={Cierre} durationInFrames={CIERRE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="HistoriaLive" component={HistoriaLive} durationInFrames={HLIVE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Semaforo" component={Semaforo} durationInFrames={SEMAFORO_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Revision" component={Revision} durationInFrames={REVISION_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Regulados" component={Regulados} durationInFrames={REGULADOS_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Bloqueo" component={Bloqueo} durationInFrames={BLOQUEO_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Capsula" component={Capsula} durationInFrames={CAPSULA_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="OchoAnos" component={OchoAnos} durationInFrames={OCHO_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Compartir" component={Compartir} durationInFrames={COMPARTIR_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Helados" component={Helados} durationInFrames={HELADOS_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Botalon" component={Botalon} durationInFrames={BOTALON_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="BotalonSaludo" component={BotalonSaludo} durationInFrames={SALUDO_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="BotalonTarjeta" component={BotalonTarjeta} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Baletas" component={Baletas} durationInFrames={BALETAS_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="BaletasTarjeta" component={BaletasTarjeta} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NoSeDice" component={NoSeDice} durationInFrames={NOSEDICE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Primeros5" component={Primeros5} durationInFrames={PRIMEROS5_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Empresarias" component={Empresarias} durationInFrames={EMPRESARIAS_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Reglas" component={Reglas} durationInFrames={REGLAS_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Carniceria" component={Carniceria} durationInFrames={CARNICERIA_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="AnoNuevo" component={AnoNuevo} durationInFrames={ANONUEVO_DURATION} fps={30} width={1080} height={1920} />
  </>
);
