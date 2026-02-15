import { db } from "@/lib/firebase";
import {
  addDoc,
  collection,
  getDocs,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { NextResponse } from "next/server";

type EventMetadata = {
  book_id: string;
  price_shown: number;
  source: string;
};

interface Event {
  ab_variant: string;
  event_name: string;
  metadata: EventMetadata;
  page_url: string;
  session_id: string;
  step_index: number;
  timestamp: Timestamp;
  userId: string;
}

export async function GET() {
  const querySnapshot = await getDocs(collection(db, "events"));
  const events = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(events);
}

export async function POST(request: Request) {
  try {
    const body: Partial<Event> = await request.json();

    if (!body.event_name || !body.step_index === undefined) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const newEvent = {
      ...body,
      timestamp: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, "events"), newEvent);

    return NextResponse.json(
      { id: docRef.id, message: "Success" },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof Error)
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
