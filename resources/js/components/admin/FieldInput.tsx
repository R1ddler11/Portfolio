import type { AdminFieldConfig } from '@/types/admin';
import { ChangeEvent, useEffect, useState } from 'react';

import { MediaPreview } from './MediaPreview';

type AdminFormValue = string | number | boolean | File | null;

export function FieldInput({
    data,
    errors,
    field,
    setData,
}: {
    data: Record<string, AdminFormValue>;
    errors: Record<string, string>;
    field: AdminFieldConfig;
    setData: (key: string, value: AdminFormValue) => void;
}) {
    const [cropSource, setCropSource] = useState<string | null>(null);
    const [cropFile, setCropFile] = useState<File | null>(null);
    const [cropX, setCropX] = useState(50);
    const [cropY, setCropY] = useState(50);
    const [cropZoom, setCropZoom] = useState(1);
    const [cropStatus, setCropStatus] = useState('');
    const value = data[field.name] ?? '';
    const currentValue = field.currentField ? data[field.currentField] : value;
    const textValue = value instanceof File ? '' : String(value);
    const previewValue =
        cropSource ?? (currentValue instanceof File ? null : currentValue);
    const commonClass =
        'mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-black outline-none transition-colors focus:border-black';
    const isWide = field.type === 'textarea' || field.type === 'file';
    const hasCrop = Boolean(field.cropAspect);

    useEffect(() => {
        return () => {
            if (cropSource) {
                URL.revokeObjectURL(cropSource);
            }
        };
    }, [cropSource]);

    async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0] ?? null;

        if (!file) {
            setCropFile(null);
            setCropSource(null);
            setCropStatus('');
            setData(field.name, null);
            return;
        }

        if (
            !hasCrop ||
            !file.type.startsWith('image/') ||
            file.type === 'image/svg+xml'
        ) {
            setCropFile(null);
            setCropSource(null);
            setCropStatus('');
            setData(field.name, file);
            return;
        }

        const source = URL.createObjectURL(file);
        setCropFile(file);
        setCropSource((previous) => {
            if (previous) URL.revokeObjectURL(previous);
            return source;
        });
        setCropX(50);
        setCropY(50);
        setCropZoom(1);
        setCropStatus('Centered crop prepared.');
        setData(field.name, await cropImage(file, field));
    }

    async function applyCrop() {
        if (!cropFile) return;

        setData(
            field.name,
            await cropImage(cropFile, field, {
                x: cropX,
                y: cropY,
                zoom: cropZoom,
            }),
        );
        setCropStatus('Crop applied to upload.');
    }

    return (
        <div className={isWide ? 'lg:col-span-2' : ''}>
            <span className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                {field.label}
            </span>
            {field.type === 'textarea' ? (
                <textarea
                    className={`${commonClass} min-h-28 resize-y`}
                    onChange={(event) =>
                        setData(field.name, event.target.value)
                    }
                    placeholder={field.placeholder}
                    value={textValue}
                />
            ) : field.type === 'checkbox' ? (
                <span className="mt-3 flex items-center gap-3">
                    <input
                        checked={Boolean(value)}
                        className="h-5 w-5 rounded border-neutral-300 text-black"
                        onChange={(event) =>
                            setData(field.name, event.target.checked)
                        }
                        type="checkbox"
                    />
                    <span className="text-sm text-neutral-600">
                        Show this item on the public portfolio
                    </span>
                </span>
            ) : field.type === 'select' ? (
                <select
                    className={commonClass}
                    onChange={(event) =>
                        setData(field.name, event.target.value)
                    }
                    value={textValue}
                >
                    {(field.options || []).map((option) => (
                        <option key={option || 'default'} value={option}>
                            {option || 'Default'}
                        </option>
                    ))}
                </select>
            ) : field.type === 'file' ? (
                <>
                    <input
                        accept={field.accept}
                        className={`${commonClass} cursor-pointer file:mr-4 file:rounded-full file:border-0 file:bg-black file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white`}
                        onChange={handleFileChange}
                        type="file"
                    />
                    {field.helper ? (
                        <span className="mt-2 block text-xs leading-5 text-neutral-500">
                            {field.helper}
                        </span>
                    ) : null}
                    <MediaPreview field={field} value={previewValue} />
                    {hasCrop && cropSource ? (
                        <div className="mt-4 rounded-2xl border border-neutral-200 bg-white p-4">
                            <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_1fr]">
                                <div
                                    className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100"
                                    style={{
                                        aspectRatio: String(field.cropAspect),
                                    }}
                                >
                                    <div
                                        className="h-full w-full bg-cover bg-no-repeat"
                                        style={{
                                            backgroundImage: `url(${cropSource})`,
                                            backgroundPosition: `${cropX}% ${cropY}%`,
                                            backgroundSize: `${cropZoom * 100}%`,
                                        }}
                                    />
                                </div>
                                <div className="space-y-4">
                                    <CropSlider
                                        label="Horizontal position"
                                        max={100}
                                        min={0}
                                        onChange={setCropX}
                                        value={cropX}
                                    />
                                    <CropSlider
                                        label="Vertical position"
                                        max={100}
                                        min={0}
                                        onChange={setCropY}
                                        value={cropY}
                                    />
                                    <CropSlider
                                        label="Zoom"
                                        max={2.4}
                                        min={1}
                                        onChange={setCropZoom}
                                        step={0.05}
                                        value={cropZoom}
                                    />
                                    <button
                                        className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
                                        onClick={applyCrop}
                                        type="button"
                                    >
                                        Apply Crop
                                    </button>
                                    {cropStatus ? (
                                        <p className="text-xs text-neutral-500">
                                            {cropStatus}
                                        </p>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    ) : null}
                </>
            ) : (
                <input
                    className={commonClass}
                    onChange={(event) =>
                        setData(field.name, event.target.value)
                    }
                    placeholder={field.placeholder}
                    type={field.type === 'number' ? 'number' : 'text'}
                    value={textValue}
                />
            )}
            {field.helper && field.type !== 'file' ? (
                <span className="mt-2 block text-xs leading-5 text-neutral-500">
                    {field.helper}
                </span>
            ) : null}
            {errors[field.name] ? (
                <span className="mt-2 block text-xs font-medium text-red-600">
                    {errors[field.name]}
                </span>
            ) : null}
        </div>
    );
}

function CropSlider({
    label,
    max,
    min,
    onChange,
    step = 1,
    value,
}: {
    label: string;
    max: number;
    min: number;
    onChange: (value: number) => void;
    step?: number;
    value: number;
}) {
    return (
        <div className="block">
            <span className="flex items-center justify-between text-xs font-semibold text-neutral-600">
                {label}
                <span>{Number(value).toFixed(step < 1 ? 2 : 0)}</span>
            </span>
            <input
                className="mt-2 w-full accent-black"
                max={max}
                min={min}
                onChange={(event) => onChange(Number(event.target.value))}
                step={step}
                type="range"
                value={value}
            />
        </div>
    );
}

async function cropImage(
    file: File,
    field: AdminFieldConfig,
    crop = { x: 50, y: 50, zoom: 1 },
) {
    const bitmap = await createImageBitmap(file);
    const aspect = field.cropAspect || bitmap.width / bitmap.height;
    const imageAspect = bitmap.width / bitmap.height;
    const baseWidth =
        imageAspect > aspect ? bitmap.height * aspect : bitmap.width;
    const baseHeight =
        imageAspect > aspect ? bitmap.height : bitmap.width / aspect;
    const sourceWidth = Math.max(1, baseWidth / crop.zoom);
    const sourceHeight = Math.max(1, baseHeight / crop.zoom);
    const sourceX = ((bitmap.width - sourceWidth) * crop.x) / 100;
    const sourceY = ((bitmap.height - sourceHeight) * crop.y) / 100;
    const outputWidth = field.cropOutputWidth || Math.round(sourceWidth);
    const outputHeight =
        field.cropOutputHeight || Math.round(outputWidth / aspect);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    canvas.width = outputWidth;
    canvas.height = outputHeight;
    context?.drawImage(
        bitmap,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        outputWidth,
        outputHeight,
    );
    bitmap.close();

    const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const extension = mimeType === 'image/png' ? 'png' : 'jpg';
    const baseName = file.name.replace(/\.[^.]+$/, '');
    const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
            (result) =>
                result
                    ? resolve(result)
                    : reject(new Error('Could not crop this image.')),
            mimeType,
            0.92,
        );
    });

    return new File([blob], `${baseName}-cropped.${extension}`, {
        type: mimeType,
    });
}
