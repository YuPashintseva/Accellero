import { LottieAnimation } from '../../shared/ui/LottieAnimation';
import animationUrl from '../../assets/main.json?url';
import { Trans, useTranslation } from 'react-i18next';
import { Container } from '../ui/container';
import { Typography } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { isDemoMode } from '../../shared/demo/config';
import styles from './MainInfo.module.scss';

export function MainInfo() {
  const { t } = useTranslation('common');

  return (
    <section id="main" className={styles.section}>
      <Container>
        <div className={styles.inner}>
          <Typography.Title level={1} className={styles.title}>
            <div>{t('mainInfo.title.before')}</div>
            <div className={styles.highlight}>
              {t('mainInfo.title.highlight')}
            </div>
            <div>
              <Trans
                i18nKey="mainInfo.title.after"
                t={t}
                components={{
                  wb: <span className={styles.wildberries} />,
                }}
              />
            </div>
          </Typography.Title>

          <Typography.Paragraph type="secondary" className={styles.description}>
            {t('mainInfo.description')}
          </Typography.Paragraph>

          {isDemoMode && (
            <>
              <Link className={styles.demoButton} to="/shops">
                {t('mainInfo.exploreDemo')}
                <ArrowRightOutlined aria-hidden="true" />
              </Link>
              <p className={styles.demoNote}>{t('mainInfo.demoNote')}</p>
            </>
          )}

          <div className={styles.animationRow}>
            <div className={styles.animationWrap}>
              <LottieAnimation src={animationUrl} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
