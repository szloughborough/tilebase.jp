import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeModelIds,queryModels} from '../src/scripts/candidate-state.ts';
import {validateInquiry} from '../server/inquiries.mjs';
test('shared candidate links validate, deduplicate and cap public product IDs',()=>{
 const valid=['TB-W-001','TB-F-001','TB-F-046','TB-W-003'];
 assert.deepEqual(queryModels(new URLSearchParams('models=TB-W-001,UNKNOWN,TB-W-001,TB-F-001,TB-F-046,TB-W-003'),valid),['TB-W-001','TB-F-001','TB-F-046']);
 assert.deepEqual(queryModels(new URLSearchParams('model=TB-F-046'),valid),['TB-F-046']);
 assert.deepEqual(normalizeModelIds(['UNKNOWN'],valid),[]);
});
test('the existing inquiry contract accepts a mixed-category multi-SKU request without altering supplied IDs',()=>{
 const modelIds=['TB-W-001','TB-F-046','TB-F-039'];
 const result=validateInquiry({schemaVersion:1,submissionId:crypto.randomUUID(),inquiryType:'sample',company:'TEST',contactName:'TEST',email:'test@example.com',productCategory:'both',modelIds,message:'Synthetic local contract test only',privacyAccepted:true,sourcePath:'/wholesale/samples/',utm:{}});
 assert.deepEqual(result.modelIds,modelIds);assert.equal(result.productCategory,'both');
});
