import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, FileText, Printer, Search } from 'lucide-react';
import Reveal from './Reveal';
import { shopOrders } from '../data/content';

const money = (value) => `₹${value}`;

export default function ShopExperience() {
  const [selectedId, setSelectedId] = useState(null);
  const [printStates, setPrintStates] = useState({});
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const selectedOrder = shopOrders.find((order) => order.id === selectedId);
  const printState = selectedOrder ? printStates[selectedOrder.id] || 'idle' : 'idle';

  const getStatus = (id) => {
    const state = printStates[id] || 'idle';
    if (state === 'printed') return { label: 'Printed', className: 'printed' };
    if (state === 'printing') return { label: 'Printing', className: 'printing' };
    return { label: 'Pending', className: 'pending' };
  };

  const startPrint = () => {
    if (!selectedOrder || printState === 'printing') return;
    const orderId = selectedOrder.id;
    setPrintStates((current) => ({ ...current, [orderId]: 'printing' }));
    const timer = window.setTimeout(() => {
      setPrintStates((current) => ({ ...current, [orderId]: 'printed' }));
    }, 1900);
    timers.current.push(timer);
  };

  return (
    <div className="demo-shell shop-demo">
      <div className="demo-topline">
        <span className="demo-badge">DEMO</span>
        <span>Representative shop view · sample data only · no backend connected</span>
      </div>

      <div className="shop-layout">
        <section className="shop-order-panel" aria-label="Sample incoming orders">
          <div className="shop-panel-head">
            <div>
              <div className="eyebrow">Incoming</div>
              <h3>Sample orders</h3>
            </div>
            <span className="order-count">{shopOrders.length}</span>
          </div>
          <div className="shop-order-list">
            {shopOrders.map((order) => {
              const status = getStatus(order.id);
              return (
                <button
                  key={order.id}
                  className={selectedId === order.id ? 'shop-order selected' : 'shop-order'}
                  onClick={() => setSelectedId(order.id)}
                  aria-pressed={selectedId === order.id}
                >
                  <span className="shop-order-top">
                    <b>{order.id}</b>
                    <span className={`status-pill ${status.className}`}>{status.label}</span>
                  </span>
                  <span className="shop-order-ref">{order.reference}</span>
                  <span className="shop-order-doc"><FileText size={13} /> {order.document}</span>
                  <span className="shop-order-foot">
                    <small>{order.placed}</small>
                    <b>{money(order.amount)}</b>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="shop-detail-panel" aria-label="Sample order details">
          {!selectedOrder ? (
            <Reveal className="shop-empty">
              <span className="mini-icon purple"><Search size={20} /></span>
              <h3>Select an incoming order</h3>
              <p>Open a sample order to review its printing requirements and simulate printing.</p>
            </Reveal>
          ) : (
            <div className="shop-detail" key={selectedOrder.id}>
              <div className="shop-detail-head">
                <button className="small-back" onClick={() => setSelectedId(null)}>
                  <ArrowLeft size={15} /> All orders
                </button>
                <span className="demo-badge subtle">DEMO DETAIL</span>
              </div>

              <div className="shop-detail-title">
                <div>
                  <span className="eyebrow">Order details</span>
                  <h3>{selectedOrder.id}</h3>
                  <p>{selectedOrder.reference}</p>
                </div>
                <span className={`status-pill ${getStatus(selectedOrder.id).className}`}>
                  {getStatus(selectedOrder.id).label}
                </span>
              </div>

              <div className="shop-requirements">
                <div className="requirement-head"><FileText size={16} /> Printing requirements</div>
                <dl>
                  <div><dt>Sample PDF</dt><dd>{selectedOrder.document}</dd></div>
                  <div><dt>Copies</dt><dd>{selectedOrder.copies}</dd></div>
                  <div><dt>Printing type</dt><dd>{selectedOrder.sides}</dd></div>
                  <div><dt>Orientation</dt><dd>{selectedOrder.orientation}</dd></div>
                  <div><dt>Estimated amount</dt><dd>{money(selectedOrder.amount)}</dd></div>
                </dl>
              </div>

              <div className="shop-monitor">
                <div className="monitor-head">
                  <span><Printer size={15} /> Shop monitor</span>
                  <small>No real printer connected</small>
                </div>
                <div className={`monitor-screen ${printState}`} aria-live="polite">
                  {printState === 'idle' && (
                    <div className="monitor-idle">
                      <span className="monitor-icon"><Printer size={26} /></span>
                      <b>Ready to print</b>
                      <small>Open an order and start the demo print.</small>
                    </div>
                  )}

                  {printState === 'printing' && (
                    <div className="monitor-printing">
                      <div className="printing-sheet">
                        <span />
                        <span />
                        <span />
                      </div>
                      <b>Printing...</b>
                      <div className="monitor-progress"><span /></div>
                      <small>Processing {selectedOrder.id}</small>
                    </div>
                  )}

                  {printState === 'printed' && (
                    <div className="monitor-success">
                      <span className="success-icon"><Check size={24} /></span>
                      <b>Printed Successfully!</b>
                      <small>{selectedOrder.id} · {selectedOrder.document}</small>
                    </div>
                  )}
                </div>
              </div>

              <div className="print-action">
                <button
                  className={printState === 'printed' ? 'btn primary completed' : 'btn primary'}
                  onClick={startPrint}
                  disabled={printState !== 'idle'}
                >
                  {printState === 'printed' ? <Check size={16} /> : <Printer size={16} />}
                  {printState === 'printing' ? 'Printing...' : printState === 'printed' ? 'Completed' : 'Print'}
                </button>
              </div>
              <p className="demo-note">Printing is simulated locally. No real printer, order, or backend service is used.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
