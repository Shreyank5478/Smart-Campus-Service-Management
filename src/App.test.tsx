import { expect, test, vi } from 'vitest';
import { act, create } from 'react-test-renderer';
import App from './App';
import { LandingPage } from './components/LandingPage';
import { Login } from './components/Login';
import { StudentDashboard } from './components/StudentDashboard';

const stream = vi.hoisted(() => ({ emit: (_snapshot: any) => {}, stop: vi.fn() }));
vi.mock('./firebase', () => ({ auth: {}, db: {} }));
vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (_auth: unknown, next: Function) => { next(null); return () => {}; }
}));
vi.mock('firebase/firestore', () => ({
  query: vi.fn(), collection: vi.fn(),
  onSnapshot: (_query: unknown, next: typeof stream.emit) => {
    stream.emit = next;
    return stream.stop;
  }
}));
vi.mock('./components/LandingPage', () => ({ LandingPage: () => null }));
vi.mock('./components/Login', () => ({ Login: () => null }));
vi.mock('./components/StudentDashboard', () => ({ StudentDashboard: () => null }));
vi.mock('./components/AdminDashboard', () => ({ AdminDashboard: () => null }));
vi.mock('./components/StaffDashboard', () => ({ StaffDashboard: () => null }));
vi.mock('./components/RequestDetails', () => ({ RequestDetails: () => null }));

test('a snapshot followed by submission and a replay displays exactly one student ticket', () => {
  let view!: ReturnType<typeof create>;
  act(() => { view = create(<App />); });
  act(() => view.root.findByType(LandingPage).props.onGetStarted());
  act(() => view.root.findByType(Login).props.onLogin('Test', 'Student', 's1'));
  const dashboard = () => view.root.findByType(StudentDashboard).props;
  const ticket = { studentId: 's1', description: 'Broken projector' };
  const snapshot = { docs: [
    { id: 'one', data: () => ticket },
    { id: 'two', data: () => ({ studentId: 's2' }) }
  ] };
  act(() => stream.emit(snapshot));
  act(() => dashboard().onAddRequest(ticket));
  expect(dashboard().requests).toEqual([expect.objectContaining({ id: 'one' })]);
  act(() => stream.emit(snapshot));
  expect(dashboard().requests).toHaveLength(1);
  act(() => view.unmount());
  expect(stream.stop).toHaveBeenCalledTimes(1);
});
