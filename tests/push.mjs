import os from 'node:os';import path from 'node:path';import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
import {createPush,validate} from '../lib/push.js';import * as wp from 'web-push';
const ec=crypto.createECDH('prime256v1');ec.generateKeys();const keys={p256dh:ec.getPublicKey('base64url'),auth:crypto.randomBytes(16).toString('base64url')};
const sub=h=>({endpoint:`https://${h}/x/1`,keys});const D=path.join(os.tmpdir(),'darmon-push-'+process.pid);fs.rmSync(D,{recursive:true,force:true});
const out=[];let err=null;const P=createPush(D,{send:async(s,d)=>{if(err)throw err;out.push(JSON.parse(d))}});
const T=(d,h)=>new Date(`${d}T${h}:00+05:00`);const body=(times,done={},h='fcm.googleapis.com')=>({sub:sub(h),tz:'Asia/Tashkent',times,done});
for(const h of ['localhost','169.254.169.254','evil.com','fcm.googleapis.com.evil.com'])assert.equal(validate(body([],{},h)),null);
assert(validate(body([],{},'web.push.apple.com')));
const S=[{t:'08:00',s:'2027-01-01',e:'2027-01-02'},{t:'23:50',s:'2027-01-01',e:null}];
assert.equal(P.put(body(S),T('2027-01-01','09:00')),204);await P.tick(T('2027-01-01','09:00'));assert.equal(out.length,0);
await P.tick(T('2027-01-01','23:49'));assert.equal(out.length,0);await P.tick(T('2027-01-01','23:50'));await P.tick(T('2027-01-01','23:51'));assert.deepEqual(out.splice(0),[{t:'23:50',d:'2027-01-01',again:false}]);
await P.tick(T('2027-01-02','00:20'));assert.deepEqual(out.splice(0),[{t:'23:50',d:'2027-01-01',again:true}]); // yarim tundan keyin takror
err={statusCode:500};await P.tick(T('2027-01-02','08:00'));err=null;await P.tick(T('2027-01-02','08:01'));assert.equal(out.splice(0).length,1);
P.put(body(S,{'2027-01-02':['08:00']}),T('2027-01-02','08:05'));await P.tick(T('2027-01-02','08:31'));assert.equal(out.length,0); // belgilangan: takror yo'q
await P.tick(T('2027-01-03','08:00'));assert.equal(out.length,0); // kurs tugagan
const Q=createPush(D,{send:async()=>{}});assert.equal(Q.publicKey,P.publicKey);assert.equal(Q.size,1);
err={statusCode:410};await P.tick(T('2027-01-03','23:50'));assert.equal(P.size,0);
const v=wp.generateVAPIDKeys();const q=await wp.generateRequestDetails(sub('web.push.apple.com'),'{}',{vapidDetails:{subject:'https://darmon.example.uz',...v},TTL:1200,urgency:'high'});console.log('request ok',q.method,q.headers['Content-Encoding'],q.headers.Urgency);
fs.rmSync(D,{recursive:true,force:true});console.log('push: hammasi togri');
