// Drawn, animated card art for the company systems. Deliberately generic: no
// company screens, names or data — the real (dev) screens open separately.
import { Icon } from './ui'
import styles from './ProjectArt.module.css'

export type ArtName = 'stock' | 'auction' | 'sync' | 'pos'

function Stock() {
  // A phone scans a barcode, then the lots on the checklist tick off one by one.
  return (
    <div className={styles.stock}>
      <div className={styles.scanner}>
        <div className={styles.barcode}>
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ width: [2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3][i] }} />
          ))}
        </div>
        <span className={styles.beam} />
      </div>
      <ul className={styles.checklist}>
        {['LOT-A1', 'LOT-B2', 'LOT-C3'].map((lot, i) => (
          <li key={lot} style={{ animationDelay: `${0.8 + i * 0.7}s` }}>
            <span className={styles.box} style={{ animationDelay: `${0.8 + i * 0.7}s` }}>
              <Icon name="check" size={12} />
            </span>
            <span className="mono">{lot}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Auction() {
  // The gavel strikes and the lot's price tag gets stamped SOLD.
  return (
    <div className={styles.auction}>
      <span className={styles.gavel}>
        <Icon name="gavel" size={64} />
      </span>
      <div className={styles.tag}>
        <span className={styles.tagLabel}>LOT 07</span>
        <span className={`${styles.price} mono`}>฿12,300</span>
        <span className={styles.sold}>SOLD</span>
      </div>
    </div>
  )
}

function Sync() {
  // Records travel both ways between the internal system and the ERP.
  return (
    <div className={styles.sync}>
      <div className={styles.node}>
        <Icon name="grid" size={22} />
        <span>Internal</span>
      </div>
      <div className={styles.lanes} aria-hidden="true">
        <div className={styles.lane}>
          <i />
          <i />
          <i />
        </div>
        <div className={`${styles.lane} ${styles.laneBack}`}>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={styles.node}>
        <Icon name="sync" size={22} />
        <span>Oracle ERP</span>
      </div>
    </div>
  )
}

function Pos() {
  // A receipt feeds out of the till, line by line, ending on the total.
  return (
    <div className={styles.pos}>
      <div className={styles.till}>
        <span className={styles.slot} />
      </div>
      <div className={styles.receipt}>
        <span className={styles.line} style={{ width: '70%' }} />
        <span className={styles.line} style={{ width: '55%' }} />
        <span className={styles.line} style={{ width: '62%' }} />
        <span className={styles.line} style={{ width: '48%' }} />
        <span className={styles.line} style={{ width: '66%' }} />
        <span className={`${styles.total} mono`}>TOTAL ฿1,290</span>
      </div>
    </div>
  )
}

export default function ProjectArt({ art }: { art: ArtName }) {
  return (
    <div className={`${styles.art} ${styles[`${art}Bg`]}`} aria-hidden="true">
      {art === 'stock' && <Stock />}
      {art === 'auction' && <Auction />}
      {art === 'sync' && <Sync />}
      {art === 'pos' && <Pos />}
    </div>
  )
}
