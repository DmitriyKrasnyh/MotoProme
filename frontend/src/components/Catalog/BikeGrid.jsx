import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import BikeCard from './BikeCard.jsx';
import EmptyState from './EmptyState.jsx';
import styles from './Catalog.module.css';

const PAGE_SIZE = 9;

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonImg} />
      <div className={styles.skeletonBody}>
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
      </div>
    </div>
  );
}

export default function BikeGrid() {
  const { filteredBikes, loading } = useApp();
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => { setVisible(PAGE_SIZE); }, [filteredBikes]);

  if (loading) {
    return (
      <div className={styles.bikeGrid}>
        {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (filteredBikes.length === 0) {
    return <div className={styles.bikeGrid}><EmptyState /></div>;
  }

  const shown = filteredBikes.slice(0, visible);
  const hasMore = visible < filteredBikes.length;

  return (
    <>
      <div className={styles.bikeGrid}>
        {shown.map((bike, i) => <BikeCard key={bike.id} bike={bike} index={i} />)}
      </div>
      {hasMore && (
        <div className={styles.loadMore}>
          <button className="btn-outline" onClick={() => setVisible(v => v + PAGE_SIZE)}>
            Показать ещё ({filteredBikes.length - visible})
          </button>
        </div>
      )}
    </>
  );
}
