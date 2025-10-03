import React, { useState } from 'react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import styles from './History.module.scss';

const History = (): React.ReactElement => {
  const { isDarkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState('national-movement');

  return (
    <div className={`${styles.historyPage} ${isDarkMode ? styles.dark : ''}`}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>The History of Palestine</h1>
            <p className={styles.subtitle}>
              A journey through millennia of culture, tradition, and resilience
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section className={styles.timeline}>
          <h2 className={styles.sectionTitle}>Historical Milestones</h2>
          
          <div className={styles.timelineContainer}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>3000 BC</div>
              <div className={styles.timelineContent}>
                <h3>Early Civilizations</h3>
                <p>The region of Palestine was already settled in the Bronze Age. Canaanites, Philistines, and other peoples lived in this fertile land between the Mediterranean and the Jordan.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1000 BC</div>
              <div className={styles.timelineContent}>
                <h3>Kingdoms of Israel and Judah</h3>
                <p>Emergence of the Israelite kingdoms under David and Solomon. Jerusalem becomes the capital and religious center.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>63 BC</div>
              <div className={styles.timelineContent}>
                <h3>Roman Rule</h3>
                <p>Palestine becomes part of the Roman Empire. The region is called "Palestine," derived from the Philistines.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>636 AD</div>
              <div className={styles.timelineContent}>
                <h3>Islamic Conquest</h3>
                <p>Arab Muslims conquer Palestine. Jerusalem becomes the third holiest city of Islam. Beginning of the Arab-Islamic period.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1099-1291</div>
              <div className={styles.timelineContent}>
                <h3>Crusades</h3>
                <p>European Crusaders establish the Kingdom of Jerusalem. After 200 years, they are expelled by the Muslims.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1517-1917</div>
              <div className={styles.timelineContent}>
                <h3>Ottoman Rule</h3>
                <p>Palestine becomes part of the Ottoman Empire. The region develops under Ottoman administration.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1917</div>
              <div className={styles.timelineContent}>
                <h3>Balfour Declaration</h3>
                <p>Britain promises the establishment of a "national home for the Jewish people" in Palestine.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1948</div>
              <div className={styles.timelineContent}>
                <h3>Nakba - The Catastrophe</h3>
                <p>Establishment of the State of Israel. Over 700,000 Palestinians are expelled or flee. Beginning of the Palestinian diaspora.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1967</div>
              <div className={styles.timelineContent}>
                <h3>Six-Day War</h3>
                <p>Israel occupies the West Bank, Gaza Strip, East Jerusalem, and the Golan Heights. Beginning of the Israeli occupation.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className={styles.culture}>
          <h2 className={styles.sectionTitle}>Culture and Tradition</h2>
          
          <div className={styles.cultureGrid}>
            <div className={styles.cultureCard}>
              <h3>Language</h3>
              <p>Arabic is the mother tongue of Palestinians. Palestinian Arabic has its own dialects and expressions that reflect the rich history of the region.</p>
            </div>

            <div className={styles.cultureCard}>
              <h3>Music and Dance</h3>
              <p>Dabke, a traditional group dance, is an important part of Palestinian culture. Music plays a central role in celebrations and festivals.</p>
            </div>

            <div className={styles.cultureCard}>
              <h3>Cuisine</h3>
              <p>Palestinian cuisine is rich in flavors and traditions. Dishes like Mansaf, Maqluba, and Kanafeh are culinary treasures of the region.</p>
            </div>

            <div className={styles.cultureCard}>
              <h3>Handicrafts</h3>
              <p>Traditional crafts such as embroidery, pottery, and wood carving are passed down from generation to generation and are expressions of cultural identity.</p>
            </div>
          </div>
        </section>

        {/* Geography Section */}
        <section className={styles.geography}>
          <h2 className={styles.sectionTitle}>Geography and Landscape</h2>
          
          <div className={styles.geographyContent}>
            <div className={styles.geographyText}>
              <p>
                Palestine is located in the Middle East between the Mediterranean Sea to the west and the Jordan River to the east. 
                The region encompasses various landscapes: the fertile coastal plain, the hilly 
                regions of the West Bank, and the desert areas in the south.
              </p>
              <p>
                Historically significant cities like Jerusalem, Hebron, Nablus, and Gaza are centers of 
                Palestinian culture and history. The region is rich in archaeological 
                sites that bear witness to the long and diverse history.
              </p>
            </div>
          </div>
        </section>

        {/* Modern History Section with Tabs */}
        <section className={styles.modernHistory}>
          <h2 className={styles.sectionTitle}>Modern Development</h2>
          
          <div className={styles.tabContainer}>
            <div className={styles.tabNavigation}>
              <button 
                className={`${styles.tabButton} ${activeTab === 'national-movement' ? styles.active : ''}`}
                onClick={() => setActiveTab('national-movement')}
              >
                National Movement
              </button>
              <button 
                className={`${styles.tabButton} ${activeTab === 'intifada' ? styles.active : ''}`}
                onClick={() => setActiveTab('intifada')}
              >
                Intifada & Resistance
              </button>
              <button 
                className={`${styles.tabButton} ${activeTab === 'recognition' ? styles.active : ''}`}
                onClick={() => setActiveTab('recognition')}
              >
                International Recognition
              </button>
              <button 
                className={`${styles.tabButton} ${activeTab === 'myths-facts' ? styles.active : ''}`}
                onClick={() => setActiveTab('myths-facts')}
              >
                Myths & Facts
              </button>
              <button 
                className={`${styles.tabButton} ${activeTab === 'legal-framework' ? styles.active : ''}`}
                onClick={() => setActiveTab('legal-framework')}
              >
                Legal Framework
              </button>
              <button 
                className={`${styles.tabButton} ${activeTab === 'balfour-declaration' ? styles.active : ''}`}
                onClick={() => setActiveTab('balfour-declaration')}
              >
                Balfour Declaration
              </button>
            </div>

            <div className={styles.tabContent}>
              {activeTab === 'national-movement' && (
                <div className={styles.tabPanel}>
                  <h3>Palestinian National Movement</h3>
                  <p>
                    Since the 20th century, a strong Palestinian national movement has developed, 
                    fighting for self-determination and independence. The PLO (Palestine Liberation Organization) 
                    was founded in 1964 and represents the interests of the Palestinian people.
                  </p>
                  <p>
                    The Palestinian national movement emerged as a response to the Zionist movement and the 
                    establishment of Israel in 1948. It has evolved through various phases, from armed resistance 
                    to diplomatic efforts and popular uprisings.
                  </p>
                  <p>
                    Key organizations include the PLO, Hamas, and Fatah, each representing different approaches 
                    to achieving Palestinian rights and statehood. The movement has been instrumental in keeping 
                    the Palestinian cause alive on the international stage.
                  </p>
                </div>
              )}

              {activeTab === 'intifada' && (
                <div className={styles.tabPanel}>
                  <h3>Intifada and Resistance</h3>
                  <p>
                    The First Intifada (1987-1993) and the Second Intifada (2000-2005) were important 
                    moments of Palestinian resistance against Israeli occupation. 
                    These movements demonstrated the determination of the Palestinian people.
                  </p>
                  <p>
                    The First Intifada was largely a non-violent popular uprising that began in the Gaza Strip 
                    and quickly spread to the West Bank. It was characterized by civil disobedience, strikes, 
                    and demonstrations, and lasted for over six years.
                  </p>
                  <p>
                    The Second Intifada, also known as the Al-Aqsa Intifada, began after Ariel Sharon's 
                    controversial visit to the Temple Mount. It was more violent than the first and resulted 
                    in significant casualties on both sides.
                  </p>
                </div>
              )}

              {activeTab === 'recognition' && (
                <div className={styles.tabPanel}>
                  <h3>International Recognition</h3>
                  <p>
                    Today, Palestine is recognized by over 130 countries and has observer status at 
                    the United Nations. The Palestinian diaspora is spread worldwide 
                    and contributes to cultural diversity.
                  </p>
                  <p>
                    The Palestinian Authority was established in 1994 as part of the Oslo Accords, 
                    providing limited self-rule in parts of the West Bank and Gaza Strip. However, 
                    the ultimate goal of an independent Palestinian state remains unfulfilled.
                  </p>
                  <p>
                    International support for Palestine has grown significantly, with many countries 
                    recognizing Palestinian statehood and supporting Palestinian rights in various 
                    international forums.
                  </p>
                </div>
              )}

              {activeTab === 'myths-facts' && (
                <div className={styles.tabPanel}>
                  <h3>Myths and Facts</h3>
                  <div className={styles.mythFactGrid}>
                    <div className={styles.mythFactItem}>
                      <h4>Myth: "A land without a people for a people without a land"</h4>
                      <p><strong>Fact:</strong> Palestine was home to over 1.2 million Palestinians in 1948, with a rich history and culture spanning millennia.</p>
                    </div>
                    <div className={styles.mythFactItem}>
                      <h4>Myth: "Palestinians left voluntarily"</h4>
                      <p><strong>Fact:</strong> Over 700,000 Palestinians were forcibly expelled or fled due to violence and fear during the 1948 war.</p>
                    </div>
                    <div className={styles.mythFactItem}>
                      <h4>Myth: "There was never a Palestinian state"</h4>
                      <p><strong>Fact:</strong> While Palestine was under various empires, Palestinians have maintained their distinct identity and connection to the land for centuries.</p>
                    </div>
                    <div className={styles.mythFactItem}>
                      <h4>Myth: "Israel has a right to defend itself"</h4>
                      <p><strong>Fact:</strong> While self-defense is legitimate, the occupation and settlement expansion violate international law and Palestinian rights.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'legal-framework' && (
                <div className={styles.tabPanel}>
                  <h3>Legal Framework and International Law</h3>
                  <p>
                    The Palestinian-Israeli conflict is governed by numerous international laws and resolutions. 
                    Understanding the legal framework is crucial for comprehending the rights and obligations 
                    of all parties involved.
                  </p>
                  <div className={styles.legalSection}>
                    <h4>Key International Resolutions:</h4>
                    <ul>
                      <li><strong>UN Resolution 242 (1967):</strong> Calls for Israeli withdrawal from occupied territories</li>
                      <li><strong>UN Resolution 338 (1973):</strong> Calls for immediate ceasefire and implementation of Resolution 242</li>
                      <li><strong>UN Resolution 194 (1948):</strong> Establishes the right of Palestinian refugees to return</li>
                    </ul>
                  </div>
                  <div className={styles.legalSection}>
                    <h4>International Law Principles:</h4>
                    <ul>
                      <li>Prohibition of acquiring territory by force</li>
                      <li>Right to self-determination</li>
                      <li>Protection of civilians in armed conflict</li>
                      <li>Prohibition of collective punishment</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'balfour-declaration' && (
                <div className={styles.tabPanel}>
                  <h3>The Balfour Declaration (1917)</h3>
                  <p>
                    The Balfour Declaration was a public statement issued by the British government during World War I 
                    announcing support for the establishment of a "national home for the Jewish people" in Palestine.
                  </p>
                  <div className={styles.declarationQuote}>
                    <blockquote>
                      "His Majesty's government view with favour the establishment in Palestine of a national home 
                      for the Jewish people, and will use their best endeavours to facilitate the achievement of 
                      this object, it being clearly understood that nothing shall be done which may prejudice the 
                      civil and religious rights of existing non-Jewish communities in Palestine..."
                    </blockquote>
                  </div>
                  <p>
                    This declaration had profound consequences for the Palestinian people, as it promised their 
                    homeland to another people without their consent. The declaration ignored the rights and 
                    aspirations of the indigenous Palestinian population.
                  </p>
                  <p>
                    The Balfour Declaration is often cited as a key factor in the eventual establishment of 
                    Israel and the displacement of Palestinians, making it a central document in understanding 
                    the roots of the conflict.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default History;
