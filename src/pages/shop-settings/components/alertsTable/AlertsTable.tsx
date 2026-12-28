import { useTranslation } from 'react-i18next';
import { useMemo, useState } from 'react';
import { ALERTS_PAGE_SIZE } from '../../../../globals';
import { Alert as AntAlert, Button, Card, Grid, Table, Tag, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { Alert, Product } from '../../types';
import type { AlertsDataState } from '../alerts/types';
import { EditAlertModal } from '../editAlertModal/EditAlertModal';
import { ConfirmationModal } from '../confirmationModal';
import { deleteAlert } from '../../services';

import styles from './AlertsTable.module.scss';

type Props = {
  state: AlertsDataState;
  products: Product[];
  page: number;
  onPageChange: (page: number) => void;
  shopId: number;
  productsLoading: boolean;
  productsError: string | null;
  onUpdated: () => Promise<void> | void;
};

export function AlertsTable({
  state,
  products,
  page,
  onPageChange,
  shopId,
  productsLoading,
  productsError,
  onUpdated,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const { lg } = Grid.useBreakpoint();
  const DEFAULT_TRANSLATE = 'settings.tabs.alerts';
  const DEFAULT_TRANSLATE_FORM = `${DEFAULT_TRANSLATE}.form`;
  const DEFAULT_TRANSLATE_TABLE = `${DEFAULT_TRANSLATE}.table`;

  const [editOpen, setEditOpen] = useState(false);
  const [deleteAlertModalOpen, setDeleteAlertModalOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [selectedAlertToDelete, setSelectedAlertToDelete] =
    useState<Alert | null>(null);

  const productsByID = useMemo(() => {
    return new Map(products.map((p) => [p.id, p] as const));
  }, [products]);

  const renderStatus = (status: Alert['status']) => (
    <Tag className={styles.status}>
      {t(`${DEFAULT_TRANSLATE_TABLE}.statusValue.${status}`)}
    </Tag>
  );

  const renderType = (type: Alert['type']) =>
    t(`${DEFAULT_TRANSLATE_FORM}.alertTypes.${type}`);

  const renderProductNames = (productId: unknown) => {
    if (productId == null) {
      return t(`${DEFAULT_TRANSLATE_TABLE}.allProducts`);
    }

    const ids = Array.isArray(productId) ? productId : [productId];
    const normalizedIDs = ids
      .map((v) => (typeof v === 'number' ? v : Number(v)))
      .filter((v) => Number.isFinite(v));

    if (normalizedIDs.length === 0) {
      return String(productId);
    }

    return (
      <div className={styles.productsWrap}>
        {normalizedIDs.map((id) => (
          <div key={id} className={styles.productLine}>
            {productsByID.get(id)?.title ?? id}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card title={t(`${DEFAULT_TRANSLATE_FORM}.listTitle`)}>
      {state.error ? (
        <AntAlert
          type="error"
          showIcon
          message={t(`${DEFAULT_TRANSLATE}.error.title`)}
          description={state.error}
          className={styles.mb12}
        />
      ) : null}

      <Table<Alert>
        className={styles.table}
        size={lg ? 'middle' : 'small'}
        tableLayout="fixed"
        rowKey={(a) => a.id}
        loading={state.loading}
        dataSource={state.items}
        locale={{
          emptyText: t(`${DEFAULT_TRANSLATE}.empty`),
        }}
        pagination={{
          current: page + 1,
          pageSize: ALERTS_PAGE_SIZE,
          total: state.total,
          onChange: (p) => onPageChange(p - 1),
          showSizeChanger: false,
        }}
        columns={[
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.productName`),
            key: 'productId',
            render: (_: unknown, alert) =>
              lg ? renderProductNames(alert.productId) : (
                <div className={styles.compactAlert}>
                  <div>{renderProductNames(alert.productId)}</div>
                  <span>{alert.message}</span>
                  <span>{renderType(alert.type)}</span>
                  {renderStatus(alert.status)}
                </div>
              ),
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.productMessage`),
            dataIndex: 'message',
            key: 'message',
            responsive: ['lg'],
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.status`),
            dataIndex: 'status',
            key: 'status',
            responsive: ['lg'],
            render: renderStatus,
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.type`),
            dataIndex: 'type',
            key: 'type',
            responsive: ['lg'],
            render: renderType,
          },
          {
            title: lg ? t(`${DEFAULT_TRANSLATE_TABLE}.actions`) : undefined,
            key: 'actions',
            width: lg ? 112 : 80,
            align: 'right',
            render: (_: unknown, alert) => (
              <div>
                <Tooltip title={t(`${DEFAULT_TRANSLATE_TABLE}.modifyAlert`)}>
                  <Button
                    aria-label={t(`${DEFAULT_TRANSLATE_TABLE}.modifyAlert`)}
                    type="text"
                    shape="circle"
                    icon={<EditOutlined />}
                    onClick={() => {
                      setSelectedAlert(alert);
                      setEditOpen(true);
                    }}
                  />
                </Tooltip>
                <Tooltip title={t(`${DEFAULT_TRANSLATE_TABLE}.deleteAlert`)}>
                  <Button
                    aria-label={t(`${DEFAULT_TRANSLATE_TABLE}.deleteAlert`)}
                    type="text"
                    shape="circle"
                    icon={<DeleteOutlined />}
                    onClick={() => {
                      setSelectedAlertToDelete(alert);
                      setDeleteAlertModalOpen(true);
                    }}
                  />
                </Tooltip>
              </div>
            ),
          },
        ]}
      />

      <EditAlertModal
        open={editOpen}
        alert={selectedAlert}
        shopId={shopId}
        products={products}
        productsLoading={productsLoading}
        productsError={productsError}
        onClose={() => {
          setEditOpen(false);
          setSelectedAlert(null);
        }}
        onUpdated={async () => {
          setEditOpen(false);
          setSelectedAlert(null);
          await onUpdated();
        }}
      />

      <ConfirmationModal
        open={deleteAlertModalOpen}
        onClose={() => {
          setDeleteAlertModalOpen(false);
          setSelectedAlertToDelete(null);
        }}
        onOk={async () => {
          if (!shopId || !selectedAlertToDelete?.id) return;
          await deleteAlert({
            shopId,
            alertId: selectedAlertToDelete.id,
          });
          await onUpdated();
          setDeleteAlertModalOpen(false);
          setSelectedAlertToDelete(null);
        }}
        mainContent={
          <div>{t(`${DEFAULT_TRANSLATE_TABLE}.deleteAlertConfirmation`)}</div>
        }
      />
    </Card>
  );
}
