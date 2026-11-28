import clsx from 'clsx';
import Translate, {translate} from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const robotImage = require('@site/static/img/electronBot.webp').default;

function Feature({title, children}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={robotImage} className={styles.featureSvg} alt={title} />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{children}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className={styles.featuresTitle}>
          <Translate id="homepage.features.title">electronBot机器人的特点</Translate>
        </Heading>
        <div className="row">
          <Feature title={translate({id: 'homepage.features.desktop.title', message: '桌面级'})}>
            <Translate id="homepage.features.desktop.description">
              结构紧凑，小小的身体拥有6个舵机，非常适合桌面级使用。
            </Translate>
          </Feature>
          <Feature title={translate({id: 'homepage.features.openSource.title', message: '开源灵活'})}>
            <Translate id="homepage.features.openSource.description">
              作为完全开源项目，electronBot机器人支持自由修改和扩展。你可以添加传感器、更改外观或开发新功能，打造专属机器人。
            </Translate>
          </Feature>
          <Feature title={translate({id: 'homepage.features.stem.title', message: 'STEM教育工具'})}>
            <Translate id="homepage.features.stem.description">
              electronBot机器人融合了机械、电子、编程和3D打印等多学科知识，是激发学生创造力和培养解决问题能力的理想教具。
            </Translate>
          </Feature>
        </div>
      </div>
    </section>
  );
}
