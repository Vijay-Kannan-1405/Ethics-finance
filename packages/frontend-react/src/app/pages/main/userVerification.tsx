import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { docTypes, downloadFile } from 'services/constants';
import { routes } from 'services/constants/routes';

//
import { uploadFile } from 'services/repository/authentication';
import {
    IUserDetail,
    updateUserDocument,
    updateDocumentStatus,
    deleteDocument,
    getUserDetail,
} from 'services/repository/management';
import { DialogView } from 'src/app/components/dialog';
import { FileViewer } from 'src/app/components/fileViewer';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
import { StatusTag } from 'src/app/components/statusTag';
import SvgIcon from 'src/app/components/svg';
import { Thumbnail } from 'src/app/components/thumbnail';
import { UserContext } from 'src/providers/context';

//
export default () => {
    const user = useContext(UserContext);
    const [docType, setDocType] = useState<IDocType>();
    const [formDocType, setFormDocType] = useState<IDocType>();
    const [detail, setDetail] = useState<IUserDetail>();
    const [viewFile, setViewFile] = useState<string>('');
    // const [tab, setTab] = useState<'requirements' | 'items'>('requirements');
    const { state } = useLocation();
    const navigate = useNavigate();

    const form = useMemo(
        () =>
            ({
                ...(docType === 'other'
                    ? {
                          docType: {
                              label: 'Document Type',
                              placeHolder: 'Select document type',
                              type: 'select',
                              value: formDocType || '',
                              options: Object.entries(docTypes)
                                  .filter(
                                      ([key]) =>
                                          ![
                                              'photoID',
                                              'videoID',
                                              'mortgage',
                                              'offerIssue',
                                          ].includes(key)
                                  )
                                  .map(([key, value]) => ({
                                      id: key,
                                      label: value,
                                  })),
                              required: true,
                              requiredLabel: 'Please select document type',
                              onChange: (field) => {
                                  setFormDocType(field.value);
                              },
                          },
                      }
                    : {}),
                ...(formDocType === 'other'
                    ? {
                          docName: {
                              type: 'text',
                              label: 'Document Name',
                              required: true,
                              requiredLabel: 'Please enter document name',
                          },
                      }
                    : {}),
                file: {
                    type: 'file',
                    label: 'Upload your file here',
                    required: true,
                    value: [],
                    requiredLabel: 'Please upload a file',
                    layoutClass: '!grid-cols-1',
                    size: '!h-52 w-full',
                    accept:
                        docType === 'videoID'
                            ? 'video/mp4,video/webm,video/ogg'
                            : docType === 'photoID'
                              ? 'image/jpeg,image/png,image/jpg,application/pdf'
                              : 'image/jpeg,image/png,image/jpg,application/pdf',
                    // icon: (
                    //     <SvgIcon
                    //         path="/icons/svg/app/upload.svg"
                    //         className="w-10 h-10 text-gray-400"
                    //     />
                    // ),
                },
            }) as Record<string, IFormField>,
        [docType, formDocType]
    );

    const openDocument = (type: IDocType) => {
        setDocType(type);
    };

    const closeDocument = () => {
        setFormDocType(undefined);
        setDocType(undefined);
    };

    const handleViewFile = (file: string) => setViewFile(file);

    const call = async (payload: ILargeRecord) => {
        const fileURL = await uploadFile(payload.file[0]);
        const docId = detail?.documents?.find(
            (d) =>
                d.docType === docType ||
                d.docType === payload?.docName?.toLowerCase() ||
                d.docType === payload.docType
        )?.docId;
        const result = await updateUserDocument({
            clientId: detail!.userId!,
            docId,
            docType:
                payload.docType === 'other'
                    ? payload?.docName?.toLowerCase()
                    : payload.docType || docType!,
            url: fileURL,
        });
        if (!result.error) {
            closeDocument();
            await refetch();
        }
        return !result.error;
    };

    const updateDocStatus = async ({
        docId,
        status,
    }: {
        docId: string;
        status: string;
    }) => {
        await updateDocumentStatus({
            docId,
            status,
        });
        await refetch();
    };

    const deleteDoc = async (docId: string) => {
        await deleteDocument(docId);
        await refetch();
    };

    const refetch = () => getUserDetail(state?.userId).then(setDetail);

    useEffect(() => {
        if (!state?.userId) navigate(-1);
        else
            getUserDetail(state?.userId).then((res) => {
                if (res) setDetail(res);
                else navigate(-1);
            });
    }, [state?.userId]);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <p className="text-2xl font-bold text-primary-500">
                    {detail?.name}{' '}
                    {/* <span className="text-sm text-gray-500 capitalize">
                            ({detail?.role})
                        </span> */}
                </p>
                <p className="text-gray-400">
                    Customer ID : {detail?.userIdVisible}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-2xl font-bold text-primary-500">
                    ID Verification
                </p>
                <p className="text-gray-400 text-sm">
                    Verify customer identity through photos, videos, and
                    documents
                </p>
            </div>
            {/* <div className="flex gap-2">
                <button
                    className={
                        tab === 'requirements'
                            ? 'app-button-fill'
                            : 'app-button'
                    }
                    onClick={() => setTab('requirements')}
                >
                    Upload Requirements
                </button>
                <button
                    className={
                        tab === 'items' ? 'app-button-fill' : 'app-button'
                    }
                    onClick={() => setTab('items')}
                >
                    Verification Items
                </button>
            </div> */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="app-container flex flex-col gap-3 !p-4">
                    <p className="flex gap-2 items-center font-bold">
                        <SvgIcon
                            path="/icons/svg/app/camera.svg"
                            className="w-5 h-5"
                        />{' '}
                        Photo ID
                    </p>
                    <p className="text-gray-400 text-sm">
                        Upload a clear photo of the customer's face
                    </p>
                    <button
                        className="app-button text-center items-center gap-2 !w-full !text-sm"
                        onClick={() => openDocument('photoID')}
                    >
                        <SvgIcon
                            path="/icons/svg/app/upload.svg"
                            className="w-4 h-4"
                        />
                        Upload Photo
                    </button>
                </div>
                <div className="app-container flex flex-col gap-3 !p-4">
                    <p className="flex gap-2 items-center font-bold">
                        <SvgIcon
                            path="/icons/svg/app/video.svg"
                            className="w-5 h-5"
                        />{' '}
                        Video Verification
                    </p>
                    <p className="text-gray-400 text-sm">
                        Record a short video for verification
                    </p>
                    <button
                        className="app-button text-center items-center gap-2 !w-full !text-sm"
                        onClick={() => openDocument('videoID')}
                    >
                        <SvgIcon
                            path="/icons/svg/app/upload.svg"
                            className="w-4 h-4"
                        />
                        Upload Video
                    </button>
                </div>
                <div className="app-container flex flex-col gap-3 !p-4">
                    <p className="flex gap-2 items-center font-bold">
                        <SvgIcon
                            path="/icons/svg/app/document.svg"
                            className="w-5 h-5"
                        />{' '}
                        Documents
                    </p>
                    <p className="text-gray-400 text-sm">
                        Upload required identification documents
                    </p>
                    <button
                        className="app-button text-center items-center gap-2 !w-full !text-sm"
                        onClick={() => openDocument('other')}
                    >
                        <SvgIcon
                            path="/icons/svg/app/upload.svg"
                            className="w-4 h-4"
                        />
                        Upload Documents
                    </button>
                </div>
                <div className="app-container flex flex-col gap-2 !p-4 md:col-span-3">
                    <p className="flex gap-2 items-center font-bold">
                        Required Documents
                    </p>
                    <p className="text-gray-400 text-sm">
                        The following documents are required for verification
                    </p>
                    {detail?.documents?.length ? (
                        detail.documents.map((doc) => (
                            <div
                                key={doc.docId}
                                className="app-container border flex flex-col md:flex-row items-center gap-3 !p-4"
                            >
                                <div className="w-16 h-16 rounded-lg border overflow-hidden flex items-center justify-center">
                                    <Thumbnail url={doc.url} />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="flex gap-2 items-center font-bold capitalize">
                                        {doc.docType} {doc.mortgageIdVisible}
                                    </p>
                                    <p className="text-gray-400 text-sm flex gap-1 items-center">
                                        Uploaded on{' '}
                                        {new Date(
                                            doc.createdAt
                                        ).toLocaleDateString()}{' '}
                                        {user?.role === 'admin' && (
                                            <>
                                                by {doc.uploadedName}{' '}
                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            routes.userDetail,
                                                            {
                                                                state: {
                                                                    userId: doc.uploadedBy,
                                                                },
                                                            }
                                                        )
                                                    }
                                                >
                                                    <SvgIcon
                                                        path="/icons/svg/app/popout.svg"
                                                        className="w-5 h-5 text-blue-500"
                                                    />
                                                </button>
                                            </>
                                        )}
                                    </p>
                                    <p className="text-gray-400 text-sm flex gap-1 items-center">
                                        <StatusTag status={doc.status} />
                                        {
                                            {
                                                approved: `Approved on ${new Date(doc.updatedAt).toLocaleDateString()}`,
                                                rejected: `Rejected on ${new Date(doc.updatedAt).toLocaleDateString()}`,
                                            }[doc.status]
                                        }
                                    </p>
                                </div>
                                <div className="flex gap-2 md:self-start md:ml-auto">
                                    <button
                                        className="app-button !p-2"
                                        onClick={() => {
                                            setViewFile(doc.url);
                                        }}
                                    >
                                        <SvgIcon
                                            path="/icons/svg/app/view.svg"
                                            className="w-4 h-4"
                                        />
                                    </button>
                                    {user?.role === 'admin' && (
                                        <button
                                            className="app-button !p-2"
                                            onClick={() =>
                                                downloadFile(doc.url)
                                            }
                                        >
                                            <SvgIcon
                                                path="/icons/svg/app/download.svg"
                                                className="w-4 h-4"
                                            />
                                        </button>
                                    )}
                                    {doc.status === 'pending' &&
                                    user?.role === 'admin' ? (
                                        <>
                                            <button
                                                className="app-button !p-2 text-green-500 bg-green-200"
                                                onClick={() =>
                                                    updateDocStatus({
                                                        docId: doc.docId,
                                                        status: 'approved',
                                                    })
                                                }
                                            >
                                                <SvgIcon
                                                    path="/icons/svg/app/check.svg"
                                                    className="w-4 h-4"
                                                />
                                            </button>
                                            <button
                                                className="app-button !p-2 text-red-500 bg-red-200"
                                                onClick={() =>
                                                    updateDocStatus({
                                                        docId: doc.docId,
                                                        status: 'rejected',
                                                    })
                                                }
                                            >
                                                <SvgIcon
                                                    path="/icons/svg/app/reject.svg"
                                                    className="w-4 h-4"
                                                />
                                            </button>
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                    {doc.status !== 'approved' && (
                                        <button
                                            className="app-button !p-2 text-red-500"
                                            onClick={() => deleteDoc(doc.docId)}
                                        >
                                            <SvgIcon
                                                path="/icons/svg/app/delete.svg"
                                                className="w-4 h-4"
                                            />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-2xl font-bold text-gray-400 text-center py-5">
                            No Document Uploaded
                        </p>
                    )}
                </div>
            </div>
            <DialogView open={!!docType} close={closeDocument}>
                <div className="flex flex-col gap-2 p-5 w-[300px] sm:w-[600px]">
                    <p className="text-xl font-bold mb-4">
                        Upload {docTypes[docType as IDocType]}
                    </p>
                    <FormBuilder
                        form={form}
                        call={call}
                        buttonText="Submit"
                        buttonClass="m-auto self-center"
                    />
                </div>
            </DialogView>
            <DialogView
                open={!!viewFile}
                close={() => handleViewFile('')}
                contentClass="!bg-black !bg-opacity-50 !border-none"
            >
                <FileViewer url={viewFile} />
            </DialogView>
        </div>
    );
};
