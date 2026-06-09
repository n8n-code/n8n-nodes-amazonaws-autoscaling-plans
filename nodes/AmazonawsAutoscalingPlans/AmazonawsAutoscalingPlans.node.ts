import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsAutoscalingPlans implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Autoscaling Plans',
		name: 'N8nDevAmazonawsAutoscalingPlans',
		icon: { light: 'file:./amazonaws-autoscaling-plans.png', dark: 'file:./amazonaws-autoscaling-plans.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'AWS Auto Scaling creates scaling plans to automatically scale scalable AWS resources.',
		defaults: { name: 'Amazonaws Autoscaling Plans' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsAutoscalingPlansApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
