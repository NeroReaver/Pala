import React from 'react';
import TimelineSlider from '../../components/TimelineSlider';
import ContentSlider from '../../components/ContentSlider';
import PalestinianVoices from '../../components/PalestinianVoices';
import NumbersAndFacts from '../../components/NumbersAndFacts';
import CallToAction from '../../components/CallToAction';
import NGOSlider from '../NGOs/Components/NGOSlider';
import styles from './Home.module.scss';

const Home = (): React.ReactElement => {
  return (
    <div className={styles['home']}>
      <TimelineSlider />
      <ContentSlider />
      <PalestinianVoices />
      <NumbersAndFacts />
      <NGOSlider />
      <CallToAction />
    </div>
  );
};

export default Home;
