import React, { useState } from 'react';
import { FaCalendarAlt, FaTrash } from 'react-icons/fa';
import { useRestaurant } from '../context/RestaurantContext';
import { useToast } from '../context/ToastContext';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminReservations() {
  const { reservations, updateReservationStatus, deleteReservation } = useRestaurant();
  const { showToast } = useToast();
  const [deleteTarget, setDeleteTarget] = useState(null);

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="es-eyebrow mb-1">Dining Room &amp; Concierge</span>
          <h2 className="editorial-serif fw-bold m-0 text-dark">Reservations &amp; Inquiries</h2>
        </div>
        <span className="badge bg-brass-soft fs-6 px-3 py-2 fw-bold mono-code mt-2 mt-md-0">
          {reservations.length} Entries
        </span>
      </div>

      <div className="es-admin-panel p-0 overflow-hidden">
        {reservations.length === 0 ? (
          <div className="text-center py-5 text-stone">
            <FaCalendarAlt size={32} className="opacity-50 mb-2" />
            <p className="m-0">No reservations or inquiries logged yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle table-hover mb-0">
              <thead className="bg-linen small text-uppercase text-stone">
                <tr>
                  <th className="ps-4">Ref ID</th>
                  <th>Guest</th>
                  <th>Type &amp; Details</th>
                  <th>Notes</th>
                  <th>Status</th>
                  <th className="text-end pe-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((res) => (
                  <tr key={res.id}>
                    <td className="ps-4">
                      <strong className="mono-code text-dark">{res.id}</strong>
                      <small className="text-stone d-block">{res.type}</small>
                    </td>
                    <td>
                      <strong className="small text-dark d-block">{res.name}</strong>
                      <small className="text-stone d-block">{res.email}</small>
                      <small className="text-stone">{res.phone}</small>
                    </td>
                    <td className="small">
                      {res.date ? (
                        <>
                          <strong className="text-dark d-block">
                            {res.date} · {res.timeSlot}
                          </strong>
                          <span className="text-stone">
                            {res.guests} Guests · {res.zone}
                          </span>
                        </>
                      ) : (
                        <strong className="text-dark">{res.subject}</strong>
                      )}
                    </td>
                    <td className="small text-stone" style={{ maxWidth: '240px' }}>
                      {res.notes || '—'}
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ width: '130px' }}
                        value={res.status}
                        onChange={(e) => {
                          updateReservationStatus(res.id, e.target.value);
                          showToast({
                            title: 'Status Updated',
                            message: `${res.id} → ${e.target.value}`,
                            type: 'success'
                          });
                        }}
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Seated">Seated</option>
                        <option value="Completed">Completed</option>
                        <option value="Open">Open</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="text-end pe-4">
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(res)}
                        className="btn btn-sm btn-outline-danger"
                        aria-label="Delete entry"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Remove Entry?"
        message={`Delete record ${deleteTarget?.id} for ${deleteTarget?.name}?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteReservation(deleteTarget.id);
          showToast({ title: 'Removed', message: deleteTarget.id, type: 'info' });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
