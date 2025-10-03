import React from 'react';
import TravelCards from '../../components/TravelCards';
import Testimonials from '../../components/Testimonials';
import ImageWithText from '../../components/ImageWithText';
import styles from './Testing.module.scss';

const Testing = (): React.ReactElement => {
  return (
    <div className={styles['testing']}>
      <TravelCards />
      <Testimonials />
      <ImageWithText 
        imageSrc="/assets/img/blogImage/blogImage1.webp"
        text="Stand with Palestine"
        alt="Palestine Support Image"
      />
    </div>
  );
};

export default Testing;

