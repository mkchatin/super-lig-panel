import React, { useState, useEffect } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, Button, Spinner, Input } from '@grafana/ui';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = () => {
  return {
    main: css`
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 10px;
    `,
    top: css`
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
      border-bottom: 1px solid #444;
      padding-bottom: 5px;
    `,
    box: css`
      overflow-y: auto;
      flex-grow: 1;
    `,
    tbl: css`
      width: 100%;
      color: #ddd;
      font-size: 12px;
    `,
    th: css`
      background: #222;
      padding: 5px;
      text-align: left;
      position: sticky;
      top: 0;
      color: #56a6f7;
    `,
    td: css`
      padding: 5px;
      border-bottom: 1px solid #333;
    `,
    wait: css`
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
    `,
    foot: css`
      font-size: 10px;
      text-align: center;
      margin-top: 5px;
      color: #666;
    `
  };
};

export const SimplePanel: React.FC<Props> = ({ options, data, width, height }) => {
  const s = useStyles2(getStyles);
  
  const [liste, setListe] = useState<any[]>([]);
  const [load, setLoad] = useState(true);
  const [time, setTime] = useState('');
  const [ara, setAra] = useState('');

  const getir = async () => {
    setLoad(true);
    await new Promise(r => setTimeout(r, 800));

    const tmp = [
      { s: 1, t: 'Galatasaray', o: 17, av: 27, p: 42 },
      { s: 2, t: 'Fenerbahçe', o: 17, av: 25, p: 39 },
      { s: 3, t: 'Trabzonspor', o: 17, av: 13, p: 35 },
      { s: 4, t: 'Göztepe', o: 17, av: 12, p: 32 },
      { s: 5, t: 'Beşiktaş', o: 17, av: 8, p: 29 },
      { s: 6, t: 'Samsunspor', o: 17, av: 2, p: 25 },
      { s: 7, t: 'Başakşehir', o: 17, av: 9, p: 23 },
      { s: 8, t: 'Kocaelispor', o: 17, av: -2, p: 23 },
      { s: 9, t: 'Gaziantep FK', o: 17, av: -6, p: 23 },
      { s: 10, t: 'Alanyaspor', o: 17, av: 1, p: 21 },
      { s: 11, t: 'Gençlerbirliği', o: 17, av: -3, p: 18 },
      { s: 12, t: 'Rizespor', o: 17, av: -4, p: 18 },
      { s: 13, t: 'Konyaspor', o: 17, av: -8, p: 17 },
      { s: 14, t: 'Kasımpaşa', o: 17, av: -10, p: 15 },
      { s: 15, t: 'Antalyaspor', o: 17, av: -15, p: 15 },
      { s: 16, t: 'Kayserispor', o: 17, av: -17, p: 15 },
      { s: 17, t: 'Eyüpspor', o: 17, av: -14, p: 13 },
      { s: 18, t: 'Karagümrük', o: 17, av: -18, p: 9 },
    ];

    setListe(tmp);
    setTime(new Date().toLocaleTimeString());
    setLoad(false);
  };

  useEffect(() => {
    getir();
  }, []);

  const color = (i: number) => {
    if (!options.ac) return '#aaa';
    if (i <= 3) return options.r1 || '#00ff00';
    if (i >= 15) return options.r2 || '#ff0000';
    return '#aaa';
  };

  const sonuc = liste.filter(item => 
    item.t.toLowerCase().includes(ara.toLowerCase())
  );

  return (
    <div className={cx(s.main, css`width:${width}px;height:${height}px;`)}>
      <div className={s.top}>
        <div style={{flexGrow: 1, marginRight: '10px'}}>
           <Input 
             value={ara} 
             onChange={e => setAra(e.currentTarget.value)} 
             placeholder="Takım ara..." 
           />
        </div>
        <Button size="md" variant="secondary" onClick={getir}>
          {load ? '...' : '↻'}
        </Button>
      </div>

      {load ? (
        <div className={s.wait}><Spinner /></div>
      ) : (
        <div className={s.box}>
          <table className={s.tbl}>
            <thead>
              <tr>
                <th className={s.th}>#</th>
                <th className={s.th}>Takım</th>
                <th className={s.th}>O</th>
                <th className={s.th}>Av</th>
                <th className={s.th}>P</th>
              </tr>
            </thead>
            <tbody>
              {sonuc.map((x) => (
                <tr key={x.s} style={{borderBottom:'1px solid #333'}}>
                  <td className={s.td} style={{color: color(x.s), fontWeight:'bold'}}>{x.s}</td>
                  <td className={s.td} style={{fontWeight:'bold', color:'white'}}>{x.t}</td>
                  <td className={s.td}>{x.o}</td>
                  <td className={s.td}>{x.av}</td>
                  <td className={s.td} style={{color:'#56a6f7'}}>{x.p}</td>
                </tr>
              ))}
              {sonuc.length === 0 && (
                <tr>
                  <td colSpan={5} style={{textAlign:'center', padding:'20px', color:'#666'}}>
                    Yok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className={s.foot}>
        Son: {time} - Dev by Kerem
      </div>
    </div>
  );
};