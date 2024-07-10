import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { classNames } from '@/utils/class-names';
import styles from './Visual.module.scss';

export interface VisualProps extends Omit<ImageProps, 'onLoadingComplete' | 'onError'> {
  sizes?: string;
  className?: string;
}

const Visual: React.FC<VisualProps> = ({ className, src, alt, sizes, ...props }) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false); // Handle error scenario if needed
  };

  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
      <div className={styles['loader']}>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </div>
      {/* {isLoading && (
        <div>
          ...
        </div>
      )} */}
      {/* <Image
        src={src}
        alt={alt}
        sizes={sizes}
        onLoad={handleLoadComplete}
        onError={handleError}
        {...props}
      /> */}
    </div>
  );
};

export default Visual;
