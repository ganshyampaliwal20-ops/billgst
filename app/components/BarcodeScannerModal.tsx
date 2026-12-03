'use client';

import { useEffect } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { toast } from 'react-hot-toast';

interface BarcodeScannerModalProps {
    elementId: string;
    title?: string;
    subtitle?: string;
    onScan: (decodedText: string) => void;
    onClose: () => void;
}

export default function BarcodeScannerModal({
    elementId,
    title = '📷 Mobile Scanner',
    subtitle = 'Scan Barcode or QR Code',
    onScan,
    onClose,
}: BarcodeScannerModalProps) {
    useEffect(() => {
        let scanner: Html5Qrcode | null = null;
        let cancelled = false;

        const timer = setTimeout(() => {
            if (cancelled) return;
            try {
                scanner = new Html5Qrcode(elementId);
                scanner.start(
                    { facingMode: 'environment' },
                    { fps: 10, qrbox: { width: 250, height: 250 } },
                    (decodedText) => {
                        if (scanner && scanner.isScanning) {
                            scanner.stop().then(() => {
                                scanner?.clear();
                                onClose();
                                onScan(decodedText);
                            }).catch(() => {
                                onClose();
                                onScan(decodedText);
                            });
                        }
                    },
                    () => {}
                ).catch((error) => {
                    const errStr = String(error);
                    if (errStr.includes('NotAllowedError') || errStr.includes('Permission denied')) {
                        toast.error('Camera access denied! Please allow Camera permission from Android Settings.');
                    } else {
                        toast.error('Camera error: ' + errStr);
                    }
                    onClose();
                });
            } catch (e: any) {
                toast.error('Scanner error: ' + (e?.message || 'Unable to start camera'));
                onClose();
            }
        }, 120);

        return () => {
            cancelled = true;
            clearTimeout(timer);
            if (scanner && scanner.isScanning) {
                scanner.stop().then(() => {
                    scanner?.clear();
                }).catch(() => {});
            }
        };
    }, [elementId]);

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                background: 'rgba(15, 23, 42, 0.72)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    background: '#ffffff',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
                }}
            >
                <div
                    style={{
                        padding: '18px 20px',
                        borderBottom: '1px solid #e2e8f0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <div>
                        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>{title}</h3>
                        {subtitle && (
                            <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748b' }}>{subtitle}</p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            border: 'none',
                            background: '#f1f5f9',
                            color: '#475569',
                            fontWeight: 700,
                            cursor: 'pointer',
                        }}
                    >
                        ✕
                    </button>
                </div>
                <div style={{ padding: '20px' }}>
                    <div id={elementId} style={{ width: '100%', borderRadius: '12px', overflow: 'hidden' }}></div>
                    <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b', marginTop: '14px', fontWeight: 600 }}>
                        Position the barcode inside the box to scan
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            width: '100%',
                            marginTop: '16px',
                            background: '#f1f5f9',
                            color: '#334155',
                            padding: '12px',
                            borderRadius: '12px',
                            fontWeight: 800,
                            border: '1px solid #e2e8f0',
                            cursor: 'pointer',
                        }}
                    >
                        Cancel / Close
                    </button>
                </div>
            </div>
        </div>
    );
}
