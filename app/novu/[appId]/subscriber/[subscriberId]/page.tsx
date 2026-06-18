'use client';

import { Inbox, InboxContent, useCounts } from "@novu/react";
import { useParams } from "next/navigation";

function UnseenCount() {
  const { counts, isLoading } = useCounts({
    filters: [{ seen: false }],
  });

  const unseenCount = counts?.[0]?.count ?? 0;

  if (isLoading) {
    return <>Unseen count: ...</>;
  }

  return <div>Unseen count: {unseenCount}</div>;
}

type NovuParams = {
  appId?: string;
  subscriberId?: string;
};

export default function NovuInboxPage() {
  const params = useParams<NovuParams>();

  const appId = params.appId ? decodeURIComponent(params.appId) : "";
  const subscriberId = params.subscriberId
    ? decodeURIComponent(params.subscriberId)
    : "";

  if (!appId || !subscriberId) {
    return <div>Missing appId or subscriberId in route params.</div>;
  }

  return (
    <>
      <Inbox applicationIdentifier={appId} subscriber={subscriberId}>
        <InboxContent />
        <br />
        <UnseenCount />
      </Inbox>
    </>
  );
}