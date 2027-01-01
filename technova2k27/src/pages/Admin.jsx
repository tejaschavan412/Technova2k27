import React, { useState, useEffect } from 'react';
import './Admin.css';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { auth, db } from '../services/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, getDoc, where, deleteDoc, setDoc } from 'firebase/firestore';
import { Lock, LogOut, RefreshCw } from 'lucide-react';
import { sendPaymentVerifiedEmail } from '../services/api';
import { eventDetails } from '../components/commonData';

const Admin = () => {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [adminProfile, setAdminProfile] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [filterPaymentStatus, setFilterPaymentStatus] = useState('');
    const [sortOrder, setSortOrder] = useState('newest');
    const [filterDate, setFilterDate] = useState('');
    const [editingRegistration, setEditingRegistration] = useState(null);
    const [deleteRegistrationId, setDeleteRegistrationId] = useState(null);
    const [deleteConfirmationText, setDeleteConfirmationText] = useState('');
    const [eventsConfig, setEventsConfig] = useState({});

    useEffect(() => {
        let unsubConfig = null;
        if (db && adminProfile?.role === 'super_admin') {
            unsubConfig = onSnapshot(doc(db, 'settings', 'eventsConfig'), (docSnap) => {
                if (docSnap.exists()) {
                    setEventsConfig(docSnap.data());
                } else {
                    setEventsConfig({});
                }
            });
        }
        return () => {
            if (unsubConfig) unsubConfig();
        };
    }, [adminProfile]);

    const toggleRegistration = async (eventName) => {
        try {
            const currentStatus = eventsConfig[eventName] === false ? false : true; // Default true
            await setDoc(doc(db, 'settings', 'eventsConfig'), {
                [eventName]: !currentStatus
            }, { merge: true });
        } catch (error) {
            console.error("Error updating event config:", error);
            alert("Failed to update status: " + error.message);
        }
    };

    const handleStatusUpdate = async (reg, status) => {
        try {
            if (status === 'confirmed') {
                // Call Backend for verification (token generation + email)
                const response = await sendPaymentVerifiedEmail({
                    registrationId: reg.id,
                    eventName: reg.category,
                    teamMembers: reg.type === 'team' ? reg.teamMembers : [reg.name],
                    emails: reg.type === 'team' ? reg.teamMembers.map(m => m.email) : [reg.email]
                });

                if (!response.success) {
                    throw new Error(response.message || "Backend verification failed");
                }
                alert(`Success! Token generated: ${response.token}`);
            } else {
                // Standard Firestore update for other statuses (e.g., rejected)
                await updateDoc(doc(db, 'registrations', reg.id), {
                    paymentStatus: status
                });
            }
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Failed to update status: " + error.message);
        }
    };

    const handleEditClick = (reg) => {
        setEditingRegistration(reg);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const updatePayload = {
                paymentStatus: editingRegistration.paymentStatus,
                transactionId: editingRegistration.transactionId,
                category: editingRegistration.category,
                college: editingRegistration.college
            };
            if (editingRegistration.type !== 'team') {
                updatePayload.name = editingRegistration.name;
                updatePayload.email = editingRegistration.email;
                updatePayload.phone = editingRegistration.phone;
            } else {
                updatePayload.teamMembers = editingRegistration.teamMembers;
            }
            await updateDoc(doc(db, 'registrations', editingRegistration.id), updatePayload);
            setEditingRegistration(null);
        } catch (err) {
            alert("Failed to update: " + err.message);
        }
    };

    const handleDeleteClick = (id) => {
        setDeleteRegistrationId(id);
        setDeleteConfirmationText('');
    };

    const confirmDelete = async () => {
        if (deleteConfirmationText.toLowerCase() === 'delete registration') {
            try {
                await deleteDoc(doc(db, 'registrations', deleteRegistrationId));
                setDeleteRegistrationId(null);
                setDeleteConfirmationText('');
            } catch (err) {
                alert("Failed to delete: " + err.message);
            }
        } else {
            alert("Please type 'delete registration' exactly.");
        }
    };

    const cancelDelete = () => {
        setDeleteRegistrationId(null);
        setDeleteConfirmationText('');
    };

    useEffect(() => {
        let unsubReg = null;

        if (!auth || !db) {
            setError('Firebase is not configured (.env missing). Add VITE_FIREBASE_* keys to enable Admin login.');
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                try {
                    // Fetch Admin Profile
                    const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
                    if (adminDoc.exists()) {
                        const profile = adminDoc.data();
                        setAdminProfile(profile);

                        // Subscribe to registrations based on role
                        // Robustly find eventId (handle case-sensitivity or trailing spaces)
                        const profileKeys = Object.keys(profile);
                        const eventIdKey = profileKeys.find(k => k.toLowerCase().trim() === 'eventid');
                        const eventId = eventIdKey ? profile[eventIdKey] : null;

                        console.log(`Admin Dashboard Check: Keys found: ${profileKeys.join(', ')}`);
                        console.log(`Admin Dashboard Check: Resolved eventId: "${eventId}" (from key "${eventIdKey}")`);

                        let q;
                        if (profile.role === 'super_admin') {
                            q = query(collection(db, 'registrations'));
                        } else if (profile.role === 'event_admin' && eventId) {
                            // Update profile object for UI consistency
                            profile.eventId = eventId;
                            q = query(
                                collection(db, 'registrations'),
                                where('category', '==', eventId)
                            );
                        } else {
                            console.warn("Admin Dashboard: Access Blocked. Missing eventId or role. Profile Data:", profile);
                            setRegistrations([]);
                            setLoading(false);
                            return;
                        }

                        if (unsubReg) unsubReg();
                        unsubReg = onSnapshot(q, (snapshot) => {
                            if (profile.role === 'super_admin' && snapshot.docs.length > 0) {
                                console.log("Super Admin Debug: Sample Registration Category:", snapshot.docs[0].data().category);
                            }
                            console.log(`Admin Dashboard: Received ${snapshot.docs.length} registrations for "${profile.eventId || 'All'}"`);
                            const data = snapshot.docs.map(doc => {
                                const d = doc.data();
                                let name = d.name;
                                let email = d.email;
                                let phone = d.phone;
                                let college = d.college;

                                if (d.type === 'team' && d.teamMembers && d.teamMembers.length > 0) {
                                    const leader = d.teamMembers[0];
                                    name = `${leader.firstName} ${leader.lastName} ${d.teamMembers.length > 1 ? `(+${d.teamMembers.length - 1})` : ''}`;
                                    email = leader.email;
                                    phone = leader.mobile;
                                    college = leader.college;
                                }

                                return {
                                    id: doc.id,
                                    ...d,
                                    paymentStatus: d.paymentStatus || 'pending_verification',
                                    name: name || 'Unknown',
                                    email: email || 'No Email',
                                    phone: phone || 'No Phone',
                                    college: college || 'Unknown College',
                                    category: d.category || 'Unknown',
                                    transactionId: d.transactionId || '-'
                                };
                            });
                            setRegistrations(data);
                            setLoading(false);
                        }, (err) => {
                            console.error("Admin Dashboard Error (Snapshot):", err);
                            setError(`Permissions Denied: ${err.message}`);
                            setLoading(false);
                        });
                    } else {
                        // User not in admins collection
                        console.error("User not found in 'admins' collection:", currentUser.uid);
                        setError(`Access Denied: Your account (${currentUser.uid}) is not authorized as an admin.`);
                        signOut(auth);
                    }
                } catch (err) {
                    console.error("Error fetching admin profile:", err);
                    setError(`System Error: ${err.message || 'Failed to verify permissions.'}`);
                    setLoading(false);
                }
            } else {
                setRegistrations([]);
                setAdminProfile(null);
                setLoading(false);
                if (unsubReg) unsubReg();
            }
        });

        return () => {
            unsubscribe();
            if (unsubReg) unsubReg();
        };
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (err) {
            setError('Access Denied: Invalid credentials.');
        }
    };

    const handleLogout = () => {
        signOut(auth);
    };

    // Filter AND Search logic
    const filteredRegistrations = registrations.filter(reg => {
        const searchLower = searchTerm.toLowerCase();
        const searchMatch = reg.name?.toLowerCase().includes(searchLower) ||
            reg.email?.toLowerCase().includes(searchLower) ||
            reg.phone?.toLowerCase().includes(searchLower);

        const categoryMatch = filterCategory === '' || reg.category === filterCategory;

        const dateMatch = filterDate === '' || (reg.timestamp && reg.timestamp.startsWith(filterDate));

        const paymentStatusMatch = filterPaymentStatus === '' || reg.paymentStatus === filterPaymentStatus;

        return searchMatch && categoryMatch && dateMatch && paymentStatusMatch;
    }).sort((a, b) => {
        if (!a.timestamp) return 1;
        if (!b.timestamp) return -1;
        return sortOrder === 'newest'
            ? new Date(b.timestamp) - new Date(a.timestamp)
            : new Date(a.timestamp) - new Date(b.timestamp);
    });

    // Unique categories for Super Admin Filter Dropdown
    const categories = [...new Set(registrations.map(r => r.category))];

    // Calculate Stats
    // Treating every registration (solo or team) as one team/entry
    const totalTeams = filteredRegistrations.length;
    const totalPeople = filteredRegistrations.reduce((acc, reg) => {
        if (reg.type === 'team' && Array.isArray(reg.teamMembers)) {
            return acc + reg.teamMembers.length;
        }
        return acc + 1;
    }, 0);

    // Export to CSV function
    const exportToCSV = () => {
        const csvRows = [];

        let maxMembers = 1;
        for (const row of filteredRegistrations) {
            if (row.type === 'team' && row.teamMembers) {
                maxMembers = Math.max(maxMembers, row.teamMembers.length);
            }
        }

        const headers = ['Token'];
        for (let i = 1; i <= maxMembers; i++) {
            headers.push(`Name ${i}`);
            headers.push(`Phone ${i}`);
        }
        headers.push('Email', 'College', 'Category', 'Status', 'Ref ID', 'Date');

        csvRows.push(headers.join(','));

        for (const row of filteredRegistrations) {
            const names = Array(maxMembers).fill('');
            const phones = Array(maxMembers).fill('');

            if (row.type === 'team' && row.teamMembers && row.teamMembers.length > 0) {
                row.teamMembers.forEach((m, index) => {
                    names[index] = typeof m === 'object' ? `${m.firstName || ''} ${m.lastName || ''}`.trim() : m;
                    phones[index] = typeof m === 'object' ? (m.mobile || m.phone || '') : '';
                });
            } else {
                names[0] = row.name;
                phones[0] = row.phone;
            }

            const namePhoneValues = [];
            for (let i = 0; i < maxMembers; i++) {
                namePhoneValues.push(`"${names[i]}"`);
                namePhoneValues.push(`"${phones[i]}"`);
            }

            const values = [
                `"${row.token || '-'}"`,
                ...namePhoneValues,
                `"${row.email}"`,
                `"${row.college}"`,
                `"${row.category}"`,
                `"${row.paymentStatus}"`,
                `"${row.transactionId || '-'}"`,
                `"${row.timestamp ? new Date(row.timestamp).toLocaleString() : '-'}"`
            ];
            csvRows.push(values.join(','));
        }

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', 'registrations.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    if (user) {
        return (

            <div className="container admin-container">
                <div className="admin-header">
                    <h1 className="admin-title">
                        <Lock size={24} /> {adminProfile?.role === 'super_admin' ? 'Super Admin Dashboard' : (adminProfile?.eventId ? `Admin: ${adminProfile.eventId} ` : 'Admin Dashboard')}
                    </h1>
                    <Button onClick={handleLogout} variant="outline" size="sm">
                        <LogOut size={16} style={{ marginRight: '0.5rem' }} /> EXIT
                    </Button>
                </div>

                {error && (
                    <div style={{
                        backgroundColor: '#fee2e2',
                        color: '#ef4444',
                        padding: '1rem',
                        borderRadius: '8px',
                        marginBottom: '1rem',
                        border: '1px solid #fca5a5',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <strong>[ERROR]:</strong> {error}
                    </div>
                )}

                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="Search by name, email, phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', minWidth: '250px' }}
                        />

                        {adminProfile?.role === 'super_admin' && (
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                            >
                                <option value="">All Events</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        )}

                        {/* Common Filters (Visible to all admins, including Event Admins) */}
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <select
                                value={filterPaymentStatus}
                                onChange={(e) => setFilterPaymentStatus(e.target.value)}
                                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                            >
                                <option value="">All Statuses</option>
                                <option value="pending_verification">Pending Verification</option>
                                <option value="confirmed">Confirmed</option>
                            </select>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Date:</label>
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                />
                                {filterDate && (
                                    <button
                                        onClick={() => setFilterDate('')}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: '#ef4444',
                                            cursor: 'pointer',
                                            fontSize: '0.8rem',
                                            textDecoration: 'underline'
                                        }}
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Sort:</label>
                                <select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: '1rem', backgroundColor: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Teams / Entries</span>
                                <span style={{ fontWeight: 'bold', fontSize: '1rem', color: '#0ea5e9' }}>{totalTeams}</span>
                            </div>
                            <div style={{ width: '1px', backgroundColor: '#cbd5e1' }}></div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>People</span>
                                <span style={{ fontWeight: 'bold', fontSize: '1rem', color: '#10b981' }}>{totalPeople}</span>
                            </div>
                        </div>
                        <Button onClick={exportToCSV} variant="primary" size="sm">
                            Export CSV
                        </Button>
                    </div>

                </div>

                {/* Event Registration Controls */}
                {adminProfile?.role === 'super_admin' && (
                    <details style={{ marginBottom: '1.5rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <summary style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', cursor: 'pointer' }}>Event Registration Controls</summary>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
                            {Object.keys(eventDetails).map(eventName => {
                                const isOpen = eventsConfig[eventName] !== false; // Default to open
                                return (
                                    <div key={eventName} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: '1rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
                                        <span style={{ fontWeight: 'bold', color: '#334155' }}>{eventName}</span>
                                        <button
                                            onClick={() => toggleRegistration(eventName)}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                borderRadius: '4px',
                                                border: 'none',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                backgroundColor: isOpen ? '#fee2e2' : '#dcfce3',
                                                color: isOpen ? '#ef4444' : '#22c55e',
                                                transition: 'background-color 0.2s'
                                            }}
                                        >
                                            {isOpen ? 'Close Registration' : 'Open Registration'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </details>
                )}

                <div className="admin-table-container">
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Name</th>
                                    <th>Email / Phone</th>
                                    <th>College</th>
                                    <th>Category</th>
                                    <th>Status</th>
                                    <th>Ref ID</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRegistrations.map((reg) => (
                                    <tr key={reg.id}>
                                        <td data-label="Date">{reg.timestamp ? new Date(reg.timestamp).toLocaleString() : '-'}</td>
                                        <td data-label="Name">{reg.name}</td>
                                        <td data-label="Email / Phone">
                                            <div className="mobile-cell-content">
                                                <div>{reg.email}</div>
                                                <div className="text-muted">{reg.phone}</div>
                                            </div>
                                        </td>
                                        <td data-label="College">{reg.college}</td>
                                        <td data-label="Category" style={{ textTransform: 'capitalize' }}>{reg.category}</td>
                                        <td data-label="Status">
                                            <span className={`admin-status-badge ${reg.paymentStatus === 'confirmed' ? 'admin-status-confirmed' :
                                                reg.paymentStatus === 'pending_verification' ? 'admin-status-pending' : 'admin-status-default'
                                                }`}>
                                                {reg.paymentStatus ? reg.paymentStatus.replace('_', ' ') : 'Unknown'}
                                            </span>
                                        </td>
                                        <td data-label="Ref ID" style={{ fontFamily: 'monospace' }}>{reg.transactionId || '-'}</td>
                                        <td data-label="Actions">
                                            {reg.paymentStatus === 'pending_verification' && (
                                                <div className="admin-action-buttons" style={{ marginBottom: '0.5rem' }}>
                                                    <button
                                                        onClick={() => handleStatusUpdate(reg, 'confirmed')}
                                                        className="btn-approve"
                                                    >
                                                        APPROVE
                                                    </button>
                                                </div>
                                            )}
                                            <div className="admin-action-buttons">
                                                <button
                                                    onClick={() => handleEditClick(reg)}
                                                    className="btn-edit"
                                                >
                                                    EDIT
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteClick(reg.id)}
                                                    className="btn-delete"
                                                >
                                                    DELETE
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredRegistrations.length === 0 && (
                                    <tr>
                                        <td colSpan="8" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                                            NO REGISTRATIONS FOUND.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Delete Confirmation Modal */}
                {deleteRegistrationId && (
                    <div className="admin-modal-overlay">
                        <div className="admin-modal-content">
                            <h2 className="admin-modal-title">Confirm Deletion</h2>
                            <p style={{ marginBottom: '1rem', color: '#ef4444', fontWeight: 'bold' }}>
                                Warning: This action cannot be undone!
                            </p>
                            <p style={{ marginBottom: '1rem' }}>
                                To confirm deletion, type <strong>delete registration</strong> below.
                            </p>
                            <div className="admin-modal-form-group">
                                <input
                                    type="text"
                                    value={deleteConfirmationText}
                                    onChange={(e) => setDeleteConfirmationText(e.target.value)}
                                    placeholder="Type 'delete registration'"
                                />
                            </div>
                            <div className="admin-modal-actions">
                                <button className="btn-cancel" onClick={cancelDelete}>CANCEL</button>
                                <button className="btn-delete" onClick={confirmDelete}>DELETE</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {editingRegistration && (
                    <div className="admin-modal-overlay">
                        <div className="admin-modal-content">
                            <h2 className="admin-modal-title">Edit Registration</h2>
                            <form onSubmit={handleEditSubmit}>
                                {editingRegistration.type !== 'team' && (
                                    <>
                                        <div className="admin-modal-form-group">
                                            <label>Name</label>
                                            <input
                                                type="text"
                                                value={editingRegistration.name}
                                                onChange={(e) => setEditingRegistration({ ...editingRegistration, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="admin-modal-form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                value={editingRegistration.email}
                                                onChange={(e) => setEditingRegistration({ ...editingRegistration, email: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="admin-modal-form-group">
                                            <label>Phone</label>
                                            <input
                                                type="text"
                                                value={editingRegistration.phone}
                                                onChange={(e) => setEditingRegistration({ ...editingRegistration, phone: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </>
                                )}
                                <div className="admin-modal-form-group">
                                    <label>College</label>
                                    <input
                                        type="text"
                                        value={editingRegistration.college}
                                        onChange={(e) => setEditingRegistration({ ...editingRegistration, college: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="admin-modal-form-group">
                                    <label>Category</label>
                                    <select
                                        value={editingRegistration.category}
                                        onChange={(e) => setEditingRegistration({ ...editingRegistration, category: e.target.value })}
                                        required
                                    >
                                        <option value="" disabled>Select an event</option>
                                        {Object.keys(eventDetails).map((event) => (
                                            <option key={event} value={event}>{event}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="admin-modal-form-group">
                                    <label>Payment Status</label>
                                    <select
                                        value={editingRegistration.paymentStatus}
                                        onChange={(e) => setEditingRegistration({ ...editingRegistration, paymentStatus: e.target.value })}
                                    >
                                        <option value="pending_verification">Pending Verification</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </div>
                                <div className="admin-modal-form-group">
                                    <label>Transaction ID</label>
                                    <input
                                        type="text"
                                        value={editingRegistration.transactionId}
                                        onChange={(e) => setEditingRegistration({ ...editingRegistration, transactionId: e.target.value })}
                                    />
                                </div>
                                {editingRegistration.type === 'team' && (
                                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#1e293b' }}>Team Members</h3>
                                        {editingRegistration.teamMembers?.map((member, index) => (
                                            <div key={index} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #cbd5e1', borderRadius: '4px', backgroundColor: '#f8fafc' }}>
                                                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#475569' }}>Member {index + 1}</h4>
                                                <div className="admin-modal-form-group">
                                                    <label>First Name</label>
                                                    <input
                                                        type="text"
                                                        value={member.firstName || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, firstName: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                        required
                                                    />
                                                </div>
                                                <div className="admin-modal-form-group">
                                                    <label>Middle Name</label>
                                                    <input
                                                        type="text"
                                                        value={member.middleName || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, middleName: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                    />
                                                </div>
                                                <div className="admin-modal-form-group">
                                                    <label>Last Name</label>
                                                    <input
                                                        type="text"
                                                        value={member.lastName || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, lastName: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                        required
                                                    />
                                                </div>
                                                <div className="admin-modal-form-group">
                                                    <label>Email</label>
                                                    <input
                                                        type="email"
                                                        value={member.email || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, email: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                        required
                                                    />
                                                </div>
                                                <div className="admin-modal-form-group">
                                                    <label>Mobile Number</label>
                                                    <input
                                                        type="text"
                                                        value={member.mobile || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, mobile: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                        required
                                                    />
                                                </div>
                                                <div className="admin-modal-form-group">
                                                    <label>College</label>
                                                    <input
                                                        type="text"
                                                        value={member.college || ''}
                                                        onChange={(e) => {
                                                            const newMembers = [...editingRegistration.teamMembers];
                                                            newMembers[index] = { ...member, college: e.target.value };
                                                            setEditingRegistration({ ...editingRegistration, teamMembers: newMembers });
                                                        }}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="admin-modal-actions">
                                    <button type="button" className="btn-cancel" onClick={() => setEditingRegistration(null)}>CANCEL</button>
                                    <button type="submit" className="btn-edit" style={{ backgroundColor: '#22c55e', color: 'white', border: '2px solid black', boxShadow: '2px 2px 0px black' }}>SAVE CHANGES</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="container section-wrapper" style={{
            minHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
        }}>
            {/* Retro Window Container */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="retro-window scanline-container"
            >
                {/* Window Header */}
                <div className="retro-window-header">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Lock size={12} /> C:\ADMIN\LOGIN.EXE
                    </span>
                    <div className="retro-window-controls">
                        <div className="retro-control-box">_</div>
                        <div className="retro-control-box">□</div>
                        <div className="retro-control-box">×</div>
                    </div>
                </div>

                {/* Window Content */}
                <div className="retro-window-content">
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            backgroundColor: '#c0c0c0',
                            border: '2px solid',
                            borderTopColor: '#fff',
                            borderLeftColor: '#fff',
                            borderRightColor: '#000',
                            borderBottomColor: '#000',
                            margin: '0 auto 1rem auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Lock size={32} color="#000" />
                        </div>
                        <h1 style={{
                            color: '#000',
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.25rem',
                            marginBottom: '0.25rem'
                        }}>AUTHENTICATION REQUIRED</h1>
                        <p style={{ color: '#000', fontSize: '0.9rem', fontFamily: 'sans-serif' }}>
                            Please enter your credentials to proceed.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <label className="retro-label">
                                Username:
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="retro-input"
                                autoFocus
                            />
                        </motion.div>

                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <label className="retro-label">
                                Password:
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="retro-input"
                            />
                        </motion.div>

                        {error && (
                            <motion.div
                                className="retro-error-box"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                            >
                                <span>⚠</span> {error}
                            </motion.div>
                        )}

                        <motion.div
                            style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center' }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <button type="submit" className="retro-btn">
                                <span>ENTER SYSTEM</span>
                            </button>
                        </motion.div>
                    </form>

                    <div className="retro-status-bar">
                        <span>Status: Ready</span>
                        <span>Mem: 64KB</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Admin;