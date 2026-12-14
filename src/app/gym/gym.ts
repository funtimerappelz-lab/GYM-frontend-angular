import { CommonModule } from '@angular/common';
import { ViewEncapsulation, Component, computed, signal } from '@angular/core';
import { GymOverviewPageComponent } from '../pages/gym-overview/gym-overview';
import { GymMembersPageComponent } from '../pages/gym-members/gym-members';
import { GymAttendancePageComponent } from '../pages/gym-attendance/gym-attendance';
import { GymSchedulePageComponent } from '../pages/gym-schedule/gym-schedule';
import { GymPaymentsPageComponent } from '../pages/gym-payments/gym-payments';
import { GymTrainersPageComponent } from '../pages/gym-trainers/gym-trainers';
import { GymPlansPageComponent } from '../pages/gym-plans/gym-plans';
import { GymAlertsPageComponent } from '../pages/gym-alerts/gym-alerts';
import { GymPublicLandingPageComponent } from '../pages/gym-public-landing/gym-public-landing';
import { GymLoginPageComponent } from '../pages/gym-login/gym-login';
import { GymSidebarComponent } from '../components/gym-sidebar/gym-sidebar';

type Role = 'admin' | 'trainer' | 'member';
type Page = 'overview' | 'members' | 'attendance' | 'schedule' | 'payments' | 'trainers' | 'plans' | 'alerts';
interface Account { id: number; name: string; email: string; password: string; role: Role; phone?: string; specialty?: string; }
interface Plan { id: number; name: string; price: number; duration: number; description: string; }
interface Member { id: number; name: string; email: string; phone: string; planId: number; start: string; expires: string; status: 'Active' | 'Paused' | 'Expired'; }
interface Visit { id: number; memberId: number; date: string; in: string; out?: string; }
interface Payment { id: number; memberId: number; amount: number; date: string; method: string; status: 'Paid' | 'Pending'; }
interface GymClass { id: number; title: string; trainerId: number; date: string; time: string; duration: number; capacity: number; bookings: number[]; }

const today = new Date().toISOString().slice(0, 10);
const plusDays = (days: number) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0, 10); };
const initialUsers: Account[] = [
  {id:1,name:'Jordan Blake',email:'admin@atlasgym.demo',password:'atlas-admin',role:'admin',phone:'555-0101'},
  {id:2,name:'Casey Morgan',email:'trainer@atlasgym.demo',password:'atlas-trainer',role:'trainer',phone:'555-0148',specialty:'Strength & conditioning'},
  {id:101,name:'Taylor Reed',email:'member@atlasgym.demo',password:'atlas-member',role:'member',phone:'555-0172'},
  {id:102,name:'Alex Rivera',email:'alex.rivera@example.com',password:'member123',role:'member',phone:'555-0191'},
  {id:103,name:'Sam Carter',email:'sam.carter@example.com',password:'member123',role:'member',phone:'555-0139'},
];
const initialPlans: Plan[] = [
  {id:1,name:'Open Gym',price:39,duration:30,description:'Full access to the strength and cardio floor.'},
  {id:2,name:'All Access',price:69,duration:30,description:'Gym floor, group classes, and recovery lounge.'},
  {id:3,name:'Annual Club',price:599,duration:365,description:'A full year of training with the best monthly rate.'},
];
const initialMembers: Member[] = [
  {id:101,name:'Taylor Reed',email:'member@atlasgym.demo',phone:'555-0172',planId:2,start:plusDays(-18),expires:plusDays(12),status:'Active'},
  {id:102,name:'Alex Rivera',email:'alex.rivera@example.com',phone:'555-0191',planId:1,start:plusDays(-27),expires:plusDays(3),status:'Active'},
  {id:103,name:'Sam Carter',email:'sam.carter@example.com',phone:'555-0139',planId:3,start:plusDays(-95),expires:plusDays(270),status:'Active'},
  {id:104,name:'Morgan Ellis',email:'morgan.ellis@example.com',phone:'555-0125',planId:2,start:plusDays(-61),expires:plusDays(-4),status:'Expired'},
  {id:105,name:'Riley Chen',email:'riley.chen@example.com',phone:'555-0180',planId:1,start:plusDays(-9),expires:plusDays(21),status:'Active'},
  {id:106,name:'Jamie Brooks',email:'jamie.brooks@example.com',phone:'555-0156',planId:2,start:plusDays(-36),expires:plusDays(-2),status:'Expired'},
];
const initialVisits: Visit[] = [
  {id:1,memberId:101,date:today,in:'06:42'},{id:2,memberId:103,date:today,in:'07:15',out:'08:32'},
  {id:3,memberId:105,date:today,in:'08:04'},{id:4,memberId:102,date:plusDays(-1),in:'17:20',out:'18:41'},
];
const initialPayments: Payment[] = [
  {id:1,memberId:101,amount:69,date:plusDays(-18),method:'Card',status:'Paid'},
  {id:2,memberId:103,amount:599,date:plusDays(-95),method:'Card',status:'Paid'},
  {id:3,memberId:104,amount:69,date:plusDays(-61),method:'Card',status:'Paid'},
  {id:4,memberId:102,amount:39,date:plusDays(-27),method:'Cash',status:'Paid'},
];
const initialClasses: GymClass[] = [
  {id:1,title:'Strength Circuit',trainerId:2,date:today,time:'09:00',duration:50,capacity:12,bookings:[101,105]},
  {id:2,title:'Power Yoga',trainerId:2,date:today,time:'12:30',duration:45,capacity:16,bookings:[101]},
  {id:3,title:'Boxing Fundamentals',trainerId:2,date:today,time:'17:30',duration:55,capacity:10,bookings:[103,105]},
  {id:4,title:'Barbell Club',trainerId:2,date:plusDays(1),time:'08:00',duration:60,capacity:8,bookings:[]},
];

@Component({selector:'app-root',standalone:true,imports:[CommonModule, GymOverviewPageComponent, GymMembersPageComponent, GymAttendancePageComponent, GymSchedulePageComponent, GymPaymentsPageComponent, GymTrainersPageComponent, GymPlansPageComponent, GymAlertsPageComponent, GymPublicLandingPageComponent, GymLoginPageComponent, GymSidebarComponent],templateUrl: './gym.html',
  styleUrl: './gym.css'})
export class GymComponent {
 readonly self = this;
  readonly today=today; readonly demoAccounts=initialUsers.slice(0,3);
  readonly page=signal<Page>('overview'); readonly showLogin=signal(false); readonly user=signal<Account|null>(this.read('atlas-session',null));
  readonly accounts=signal<Account[]>(this.read('atlas-accounts',initialUsers)); readonly plans=signal<Plan[]>(this.read('atlas-plans',initialPlans));
  readonly members=signal<Member[]>(this.read('atlas-members',initialMembers)); readonly visits=signal<Visit[]>(this.read('atlas-visits',initialVisits));
  readonly payments=signal<Payment[]>(this.read('atlas-payments',initialPayments)); readonly classes=signal<GymClass[]>(this.read('atlas-classes',initialClasses));
  readonly email=signal(''); readonly password=signal(''); readonly authError=signal(''); readonly toast=signal('');
  readonly memberSearch=signal(''); readonly checkinSearch=signal(''); readonly memberFormOpen=signal(false); readonly classFormOpen=signal(false); readonly trainerFormOpen=signal(false); readonly planFormOpen=signal(false);
  readonly memberNameInput=signal(''); readonly memberEmail=signal(''); readonly memberPhone=signal(''); readonly memberPlan=signal(2);
  readonly classTitle=signal('Strength Training'); readonly classTrainer=signal(2); readonly classDate=signal(today); readonly classTime=signal('18:00'); readonly classDuration=signal(45); readonly classCapacity=signal(12);
  readonly paymentMember=signal(101); readonly paymentAmount=signal(69); readonly paymentMethod=signal('Card'); readonly extendMembership=signal(true);
  readonly trainerNameInput=signal(''); readonly trainerEmailInput=signal(''); readonly trainerPasswordInput=signal(''); readonly trainerSpecialty=signal('');
  readonly planNameInput=signal(''); readonly planPrice=signal(49); readonly planDuration=signal(30); readonly planDescription=signal('');
  readonly activeMembers=computed(()=>this.members().filter(m=>m.status==='Active'&&m.expires>=today));
  readonly visitsToday=computed(()=>this.visits().filter(v=>v.date===today));
  readonly checkedInNow=computed(()=>this.visits().filter(v=>v.date===today&&!v.out));
  readonly expiringMembers=computed(()=>this.members().filter(m=>m.status==='Expired'||(m.status==='Active'&&this.daysUntil(m.expires)<=7)).sort((a,b)=>a.expires.localeCompare(b.expires)));
  readonly expiryQueue=computed(()=>this.members().filter(m=>m.status==='Expired'||(m.status==='Active'&&this.daysUntil(m.expires)<=14)).sort((a,b)=>a.expires.localeCompare(b.expires)));
  readonly filteredMembers=computed(()=>{const q=this.memberSearch().toLowerCase();return this.members().filter(m=>`${m.name} ${m.email} ${this.planName(m.planId)}`.toLowerCase().includes(q));});
  readonly matchingCheckinMembers=computed(()=>{const q=this.checkinSearch().trim().toLowerCase();if(q.length<2)return[];return this.members().filter(m=>m.status==='Active'&& !this.checkedInNow().some(v=>v.memberId===m.id)&&`${m.name} ${m.email}`.toLowerCase().includes(q)).slice(0,5);});
  readonly todaysClasses=computed(()=>this.classes().filter(c=>c.date===today).sort((a,b)=>a.time.localeCompare(b.time)));
  readonly upcomingClasses=computed(()=>this.classes().filter(c=>c.date>=today).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)));
  readonly monthRevenue=computed(()=>this.payments().filter(p=>p.status==='Paid'&&p.date.slice(0,7)===today.slice(0,7)).reduce((sum,p)=>sum+p.amount,0));
  readonly paidTotal=computed(()=>this.visiblePayments().filter(p=>p.status==='Paid').reduce((sum,p)=>sum+p.amount,0));
  readonly todayLabel=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date());
  readonly greeting=new Date().getHours()<12?'GOOD MORNING':new Date().getHours()<18?'GOOD AFTERNOON':'GOOD EVENING';
  constructor(){const refreshed=this.members().map(m=>m.status==='Active'&&m.expires<today?{...m,status:'Expired' as const}:m);if(refreshed.some((m,i)=>m.status!==this.members()[i].status)){this.members.set(refreshed);this.persist('members',refreshed);}setTimeout(()=>{if(this.user()&&!this.allowed(this.page()))this.page.set('overview');},0);}
  navItems():{id:Page;label:string;icon:string}[]{const base:{id:Page;label:string;icon:string}[]=[{id:'overview',label:'Overview',icon:'⌂'},{id:'members',label:'Members',icon:'♙'},{id:'attendance',label:'Attendance',icon:'◉'},{id:'schedule',label:'Classes & schedule',icon:'▦'},{id:'payments',label:'Payments',icon:'＄'},{id:'trainers',label:'Trainers',icon:'✳'}];if(this.isAdmin())base.push({id:'plans',label:'Membership plans',icon:'◇'});base.push({id:'alerts',label:'Renewal alerts',icon:'⌁'});if(this.user()?.role==='member')return base.filter(i=>['overview','attendance','schedule','plans','payments','alerts'].includes(i.id));if(this.user()?.role==='trainer')return base.filter(i=>!['payments','plans','trainers'].includes(i.id));return base;}
  pageTitle():string{return({overview:'Overview',members:'Members',attendance:'Attendance',schedule:'Classes & schedule',payments:'Payments',trainers:'Trainers',plans:'Membership plans',alerts:'Renewal alerts'} as Record<Page,string>)[this.page()];}
  go(p:Page):void{if(this.navItems().some(i=>i.id===p))this.page.set(p);}
  allowed(p:Page):boolean{return this.navItems().some(i=>i.id===p);}
  firstName():string{return this.user()?.name.split(' ')[0]||'there';}
  roleName(r:Role):string{return({admin:'Club admin',trainer:'Trainer',member:'Member'} as Record<Role,string>)[r];}
  isStaff():boolean{return this.user()?.role!=='member';} isAdmin():boolean{return this.user()?.role==='admin';}
  signIn():void{const a=this.accounts().find(x=>x.email.toLowerCase()===this.email().trim().toLowerCase()&&x.password===this.password());if(!a){this.authError.set('We could not match that email and password.');return;}this.user.set(a);this.write('atlas-session',a);this.authError.set('');this.go('overview');}
  useDemo(a:Account):void{this.email.set(a.email);this.password.set(a.password);this.authError.set('');}
  signOut():void{this.user.set(null);this.write('atlas-session',null);this.page.set('overview');}
  addMember():void{if(!this.isAdmin())return;const name=this.memberNameInput().trim(),email=this.memberEmail().trim().toLowerCase(),phone=this.memberPhone().trim(),plan=this.plans().find(p=>p.id===this.memberPlan());if(!name||!/^\S+@\S+\.\S+$/.test(email)||!phone||!plan){this.notify('Complete the member details first.');return;}if(this.members().some(m=>m.email.toLowerCase()===email)){this.notify('A member already uses that email.');return;}const start=today;const member:Member={id:this.nextId(this.members()),name,email,phone,planId:plan.id,start,expires:this.dateAfter(start,plan.duration),status:'Active'};this.members.update(a=>[member,...a]);this.accounts.update(a=>[{id:member.id,name,email,password:'welcome123',role:'member',phone},...a]);this.persist('members',this.members());this.persist('accounts',this.accounts());this.memberNameInput.set('');this.memberEmail.set('');this.memberPhone.set('');this.memberFormOpen.set(false);this.notify(`${name} added. Demo sign-in password: welcome123.`);}
  addClass():void{if(!this.isStaff())return;const title=this.classTitle().trim();if(!title||!this.classTrainer()||!this.classDate()||this.classDate()<today){this.notify('Enter a name, trainer, and future class date.');return;}const c:GymClass={id:this.nextId(this.classes()),title,trainerId:this.classTrainer(),date:this.classDate(),time:this.classTime(),duration:this.classDuration(),capacity:this.classCapacity(),bookings:[]};this.classes.update(a=>[...a,c]);this.persist('classes',this.classes());this.classFormOpen.set(false);this.notify(`${title} added to the schedule.`);}
  addTrainer():void{if(!this.isAdmin())return;const name=this.trainerNameInput().trim(),email=this.trainerEmailInput().trim().toLowerCase(),password=this.trainerPasswordInput();if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<4||this.accounts().some(a=>a.email.toLowerCase()===email)){this.notify('Enter a name, unique email, and password with 4+ characters.');return;}const a:Account={id:this.nextId(this.accounts()),name,email,password,role:'trainer',specialty:this.trainerSpecialty().trim()};this.accounts.update(users=>[...users,a]);this.persist('accounts',this.accounts());this.trainerNameInput.set('');this.trainerEmailInput.set('');this.trainerPasswordInput.set('');this.trainerFormOpen.set(false);this.notify('Trainer account created.');}
  addPlan():void{if(!this.isAdmin())return;const name=this.planNameInput().trim(),description=this.planDescription().trim();if(!name||!description||this.planPrice()<1||this.planDuration()<1){this.notify('Complete all plan details.');return;}const p:Plan={id:this.nextId(this.plans()),name,price:this.planPrice(),duration:this.planDuration(),description};this.plans.update(a=>[...a,p]);this.persist('plans',this.plans());this.planFormOpen.set(false);this.notify(`${name} plan created.`);}
  checkIn(m:Member):void{if(!this.isStaff()&&this.user()?.id!==m.id)return;if(m.status!=='Active'){this.notify('Membership is not active. Renew it before checking in.');return;}if(this.checkedInNow().some(v=>v.memberId===m.id)){this.notify('This member is already checked in.');return;}const v:Visit={id:this.nextId(this.visits()),memberId:m.id,date:today,in:new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())};this.visits.update(a=>[v,...a]);this.persist('visits',this.visits());this.checkinSearch.set('');this.notify(`${m.name} checked in.`);}
  checkOut(v:Visit):void{if(!this.isStaff()&&this.user()?.id!==v.memberId)return;this.visits.update(a=>a.map(x=>x.id===v.id?{...x,out:new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}:x));this.persist('visits',this.visits());this.notify(`${this.memberName(v.memberId)} checked out.`);}
  recordPayment():void{if(!this.isStaff())return;const m=this.members().find(x=>x.id===this.paymentMember());if(!m||this.paymentAmount()<1){this.notify('Choose a member and valid payment amount.');return;}const p:Payment={id:this.nextId(this.payments()),memberId:m.id,amount:this.paymentAmount(),date:today,method:this.paymentMethod(),status:'Paid'};this.payments.update(a=>[p,...a]);this.persist('payments',this.payments());if(this.extendMembership()){const plan=this.plans().find(x=>x.id===m.planId),base=m.expires>today?m.expires:today;this.members.update(a=>a.map(x=>x.id===m.id?{...x,start:today,expires:this.dateAfter(base,plan?.duration||30),status:'Active'}:x));this.persist('members',this.members());}this.notify('Payment saved'+(this.extendMembership()?' and membership renewed.':'.'));}
  renew(m:Member):void{if(!this.isAdmin()&&this.user()?.id!==m.id)return;const plan=this.plans().find(p=>p.id===m.planId);if(!plan)return;const amount=plan.price,p:Payment={id:this.nextId(this.payments()),memberId:m.id,amount,date:today,method:'Card',status:'Paid'};this.payments.update(a=>[p,...a]);this.persist('payments',this.payments());this.members.update(a=>a.map(x=>x.id===m.id?{...x,start:today,expires:this.dateAfter(x.expires>today?x.expires:today,plan.duration),status:'Active'}:x));this.persist('members',this.members());this.notify(`${m.name}'s membership renewed · ${this.money(amount)} recorded.`);}
  memberPay():void{const member=this.memberForAccount();if(this.user()?.role==='member'&&member)this.renew(member);}
  memberPlanPrice():number{return this.plans().find(p=>p.id===this.memberForAccount()?.planId)?.price||0;}
  reserveClass(id:number):void{const item=this.classes().find(value=>value.id===id);if(item)this.bookClass(item);}
  scrollToSection(id: string): void { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  bookClass(c:GymClass):void{const m=this.members().find(x=>x.id===this.user()?.id);if(!m||m.status!=='Active'){this.notify('An active membership is required to reserve a class.');return;}if(c.bookings.includes(m.id)||c.bookings.length>=c.capacity)return;this.classes.update(a=>a.map(x=>x.id===c.id?{...x,bookings:[...x.bookings,m.id]}:x));this.persist('classes',this.classes());this.notify(`Place reserved in ${c.title}.`);}
  classPhoto(title:string):string{const q='auto=format&fit=crop&w=1000&q=78';if(/yoga|mobility|dance/i.test(title))return 'https://images.unsplash.com/photo-1518310790390-836058cb000b?'+q;if(/boxing|strength|barbell|circuit/i.test(title))return 'https://images.unsplash.com/photo-1537289045171-78b92887ed06?'+q;return 'https://images.unsplash.com/photo-1778828494354-9b717d36dc99?'+q;}  isBooked(c:GymClass):boolean{return c.bookings.includes(this.user()?.id||-1);}
  memberName(id:number):string{return this.members().find(m=>m.id===id)?.name||'Former member';}
  memberForAccount():Member|undefined{return this.members().find(m=>m.id===this.user()?.id);}
  planName(id:number):string{return this.plans().find(p=>p.id===id)?.name||'Legacy plan';}
  trainerName(id:number):string{return this.accounts().find(a=>a.id===id)?.name||'Coach';}
  trainers():Account[]{return this.accounts().filter(a=>a.role==='trainer');}
  classesByTrainer(id:number):number{return this.upcomingClasses().filter(c=>c.trainerId===id).length;}
  membersOnPlan(id:number):number{return this.members().filter(m=>m.planId===id&&m.status==='Active').length;}
  initials(n:string):string{return n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();}
  money(n:number):string{return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);}
  dateLabel(d:string):string{return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'}).format(new Date(`${d}T00:00:00`));}
  weekday(d:string):string{return new Intl.DateTimeFormat('en-US',{weekday:'short'}).format(new Date(`${d}T00:00:00`)).toUpperCase();}
  dayNum(d:string):string{return new Intl.DateTimeFormat('en-US',{day:'2-digit'}).format(new Date(`${d}T00:00:00`));}
  timeLabel(t:string):string{const [h,m]=t.split(':').map(Number);return new Date(2000,0,1,h,m).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});}
  expiryLabel(d:string):string{const n=this.daysUntil(d);return n<0?`${Math.abs(n)} days overdue`:n===0?'Expires today':`Expires in ${n} days`;}
  daysUntil(d:string):number{return Math.ceil((new Date(`${d}T00:00:00`).getTime()-new Date(`${today}T00:00:00`).getTime())/86400000);}
  dateAfter(d:string,days:number):string{const x=new Date(`${d}T00:00:00`);x.setDate(x.getDate()+days);return x.toISOString().slice(0,10);}
  recentVisits():Visit[]{return [...this.visits()].sort((a,b)=>(b.date+b.in).localeCompare(a.date+a.in)).slice(0,40);}
  visibleRecentVisits():Visit[]{const rows=this.recentVisits();return this.user()?.role==='member'?rows.filter(v=>v.memberId===this.user()?.id):rows;}
  visiblePayments():Payment[]{const rows=this.payments();return this.user()?.role==='member'?rows.filter(p=>p.memberId===this.user()?.id):rows;}
  myCheckedIn():Visit[]{return this.checkedInNow().filter(v=>v.memberId===this.user()?.id);}
  myActiveVisit():Visit|undefined{return this.myCheckedIn()[0];}
  myRecentVisits():Visit[]{return this.visits().filter(v=>v.memberId===this.user()?.id).sort((a,b)=>(b.date+b.in).localeCompare(a.date+a.in));}
  myVisitsToday():number{return this.visitsToday().filter(v=>v.memberId===this.user()?.id).length;}
  myVisitsThisMonth():number{return this.visits().filter(v=>v.memberId===this.user()?.id&&v.date.slice(0,7)===today.slice(0,7)).length;}
  myUpcomingClasses():number{return this.upcomingClasses().filter(c=>c.bookings.includes(this.user()?.id||-1)).length;}
  private nextId(items:{id:number}[]):number{return Math.max(0,...items.map(x=>x.id))+1;}
  private notify(s:string):void{this.toast.set(s);setTimeout(()=>{if(this.toast()===s)this.toast.set('');},4200);}
  private persist(key:string,value:unknown):void{this.write(`atlas-${key}`,value);}
  private read<T>(key:string,fallback:T):T{try{const x=localStorage.getItem(key);return x?JSON.parse(x) as T:fallback;}catch{return fallback;}}
  private write(k:string,v:unknown):void{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch{this.notify('Browser storage unavailable. Changes may not persist.');}}
}
