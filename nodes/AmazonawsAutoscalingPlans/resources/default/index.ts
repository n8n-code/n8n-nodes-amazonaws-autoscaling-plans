import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Scaling Plan",
					"value": "Create Scaling Plan",
					"action": "Create Scaling Plan",
					"description": "Creates a scaling plan. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan"
						}
					}
				},
				{
					"name": "Delete Scaling Plan",
					"value": "Delete Scaling Plan",
					"action": "Delete Scaling Plan",
					"description": "<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan"
						}
					}
				},
				{
					"name": "Describe Scaling Plan Resources",
					"value": "Describe Scaling Plan Resources",
					"action": "Describe Scaling Plan Resources",
					"description": "Describes the scalable resources in the specified scaling plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources"
						}
					}
				},
				{
					"name": "Describe Scaling Plans",
					"value": "Describe Scaling Plans",
					"action": "Describe Scaling Plans",
					"description": "Describes one or more of your scaling plans.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans"
						}
					}
				},
				{
					"name": "Get Scaling Plan Resource Forecast Data",
					"value": "Get Scaling Plan Resource Forecast Data",
					"action": "Get Scaling Plan Resource Forecast Data",
					"description": "<p>Retrieves the forecast data for a scalable resource.</p> <p>Capacity forecasts are represented as predicted values, or data points, that are calculated using historical data points from a specified CloudWatch load metric. Data points are available for up to 56 days. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData"
						}
					}
				},
				{
					"name": "Update Scaling Plan",
					"value": "Update Scaling Plan",
					"action": "Update Scaling Plan",
					"description": "<p>Updates the specified scaling plan.</p> <p>You cannot update a scaling plan if it is in the process of being created, updated, or deleted.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.CreateScalingPlan",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Create Scaling Plan",
					"value": "AnyScaleScalingPlannerFrontendService.CreateScalingPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Name",
			"name": "ScalingPlanName",
			"type": "string",
			"default": "",
			"description": "The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.",
			"routing": {
				"send": {
					"property": "ScalingPlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Source",
			"name": "ApplicationSource",
			"type": "json",
			"default": "{\n  \"TagFilters\": {}\n}",
			"description": "<p>A CloudFormation stack or set of tags. You can create one scaling plan per application source.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html\">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>",
			"routing": {
				"send": {
					"property": "ApplicationSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Instructions",
			"name": "ScalingInstructions",
			"type": "json",
			"default": "[\n  {\n    \"ResourceId\": {},\n    \"ScalableDimension\": {},\n    \"MinCapacity\": {},\n    \"MaxCapacity\": {},\n    \"TargetTrackingConfigurations\": {},\n    \"PredefinedLoadMetricSpecification\": {},\n    \"CustomizedLoadMetricSpecification\": {},\n    \"ScheduledActionBufferTime\": {},\n    \"PredictiveScalingMaxCapacityBehavior\": {},\n    \"PredictiveScalingMaxCapacityBuffer\": {},\n    \"PredictiveScalingMode\": {},\n    \"ScalingPolicyUpdateBehavior\": {},\n    \"DisableDynamicScaling\": {}\n  }\n]",
			"description": "<p>The scaling instructions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html\">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>",
			"routing": {
				"send": {
					"property": "ScalingInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.DeleteScalingPlan",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Delete Scaling Plan",
					"value": "AnyScaleScalingPlannerFrontendService.DeleteScalingPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Name",
			"name": "ScalingPlanName",
			"type": "string",
			"default": "",
			"description": "The name of the scaling plan.",
			"routing": {
				"send": {
					"property": "ScalingPlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Version",
			"name": "ScalingPlanVersion",
			"type": "number",
			"default": 0,
			"description": "The version number of the scaling plan. Currently, the only valid value is <code>1</code>.",
			"routing": {
				"send": {
					"property": "ScalingPlanVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Describe Scaling Plan Resources",
					"value": "AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Name",
			"name": "ScalingPlanName",
			"type": "string",
			"default": "",
			"description": "The name of the scaling plan.",
			"routing": {
				"send": {
					"property": "ScalingPlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Version",
			"name": "ScalingPlanVersion",
			"type": "number",
			"default": 0,
			"description": "The version number of the scaling plan. Currently, the only valid value is <code>1</code>.",
			"routing": {
				"send": {
					"property": "ScalingPlanVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of scalable resources to return. The value must be between 1 and 50. The default value is 50.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plan Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.DescribeScalingPlans",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Describe Scaling Plans",
					"value": "AnyScaleScalingPlannerFrontendService.DescribeScalingPlans"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Scaling Plan Names",
			"name": "ScalingPlanNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The names of the scaling plans (up to 10). If you specify application sources, you cannot specify scaling plan names.",
			"routing": {
				"send": {
					"property": "ScalingPlanNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Scaling Plan Version",
			"name": "ScalingPlanVersion",
			"type": "number",
			"default": 0,
			"description": "<p>The version number of the scaling plan. Currently, the only valid value is <code>1</code>.</p> <note> <p>If you specify a scaling plan version, you must also specify a scaling plan name.</p> </note>",
			"routing": {
				"send": {
					"property": "ScalingPlanVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Application Sources",
			"name": "ApplicationSources",
			"type": "json",
			"default": "[\n  {\n    \"TagFilters\": {}\n  }\n]",
			"description": "The sources for the applications (up to 10). If you specify scaling plan names, you cannot specify application sources.",
			"routing": {
				"send": {
					"property": "ApplicationSources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of scalable resources to return. This value can be between 1 and 50. The default value is 50.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Plans"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Get Scaling Plan Resource Forecast Data",
					"value": "AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Name",
			"name": "ScalingPlanName",
			"type": "string",
			"default": "",
			"description": "The name of the scaling plan.",
			"routing": {
				"send": {
					"property": "ScalingPlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Version",
			"name": "ScalingPlanVersion",
			"type": "number",
			"default": 0,
			"description": "The version number of the scaling plan. Currently, the only valid value is <code>1</code>.",
			"routing": {
				"send": {
					"property": "ScalingPlanVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Namespace",
			"name": "ServiceNamespace",
			"type": "options",
			"default": "autoscaling",
			"description": "The namespace of the AWS service. The only valid value is <code>autoscaling</code>. ",
			"options": [
				{
					"name": "Autoscaling",
					"value": "autoscaling"
				},
				{
					"name": "Ecs",
					"value": "ecs"
				},
				{
					"name": "Ec 2",
					"value": "ec2"
				},
				{
					"name": "Rds",
					"value": "rds"
				},
				{
					"name": "Dynamodb",
					"value": "dynamodb"
				}
			],
			"routing": {
				"send": {
					"property": "ServiceNamespace",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Id",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The ID of the resource. This string consists of a prefix (<code>autoScalingGroup</code>) followed by the name of a specified Auto Scaling group (<code>my-asg</code>). Example: <code>autoScalingGroup/my-asg</code>. ",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scalable Dimension",
			"name": "ScalableDimension",
			"type": "options",
			"default": "autoscaling:autoScalingGroup:DesiredCapacity",
			"description": "The scalable dimension for the resource. The only valid value is <code>autoscaling:autoScalingGroup:DesiredCapacity</code>. ",
			"options": [
				{
					"name": "Autoscaling Auto Scaling Group Desired Capacity",
					"value": "autoscaling:autoScalingGroup:DesiredCapacity"
				},
				{
					"name": "Ecs Service Desired Count",
					"value": "ecs:service:DesiredCount"
				},
				{
					"name": "Ec 2 Spot Fleet Request Target Capacity",
					"value": "ec2:spot-fleet-request:TargetCapacity"
				},
				{
					"name": "Rds Cluster Read Replica Count",
					"value": "rds:cluster:ReadReplicaCount"
				},
				{
					"name": "Dynamodb Table Read Capacity Units",
					"value": "dynamodb:table:ReadCapacityUnits"
				},
				{
					"name": "Dynamodb Table Write Capacity Units",
					"value": "dynamodb:table:WriteCapacityUnits"
				},
				{
					"name": "Dynamodb Index Read Capacity Units",
					"value": "dynamodb:index:ReadCapacityUnits"
				},
				{
					"name": "Dynamodb Index Write Capacity Units",
					"value": "dynamodb:index:WriteCapacityUnits"
				}
			],
			"routing": {
				"send": {
					"property": "ScalableDimension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Forecast Data Type",
			"name": "ForecastDataType",
			"type": "options",
			"default": "CapacityForecast",
			"description": "<p>The type of forecast data to get.</p> <ul> <li> <p> <code>LoadForecast</code>: The load metric forecast. </p> </li> <li> <p> <code>CapacityForecast</code>: The capacity forecast. </p> </li> <li> <p> <code>ScheduledActionMinCapacity</code>: The minimum capacity for each scheduled scaling action. This data is calculated as the larger of two values: the capacity forecast or the minimum capacity in the scaling instruction.</p> </li> <li> <p> <code>ScheduledActionMaxCapacity</code>: The maximum capacity for each scheduled scaling action. The calculation used is determined by the predictive scaling maximum capacity behavior setting in the scaling instruction.</p> </li> </ul>",
			"options": [
				{
					"name": "Capacity Forecast",
					"value": "CapacityForecast"
				},
				{
					"name": "Load Forecast",
					"value": "LoadForecast"
				},
				{
					"name": "Scheduled Action Min Capacity",
					"value": "ScheduledActionMinCapacity"
				},
				{
					"name": "Scheduled Action Max Capacity",
					"value": "ScheduledActionMaxCapacity"
				}
			],
			"routing": {
				"send": {
					"property": "ForecastDataType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The inclusive start time of the time range for the forecast data to get. The date and time can be at most 56 days before the current date and time. ",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is seven days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.</p>",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Scaling Plan Resource Forecast Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AnyScaleScalingPlannerFrontendService.UpdateScalingPlan",
			"type": "options",
			"options": [
				{
					"name": "Any Scale Scaling Planner Frontend Service Update Scaling Plan",
					"value": "AnyScaleScalingPlannerFrontendService.UpdateScalingPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Name",
			"name": "ScalingPlanName",
			"type": "string",
			"default": "",
			"description": "The name of the scaling plan.",
			"routing": {
				"send": {
					"property": "ScalingPlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scaling Plan Version",
			"name": "ScalingPlanVersion",
			"type": "number",
			"default": 0,
			"description": "The version number of the scaling plan. The only valid value is <code>1</code>. Currently, you cannot have multiple scaling plan versions.",
			"routing": {
				"send": {
					"property": "ScalingPlanVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "Application Source",
			"name": "ApplicationSource",
			"type": "json",
			"default": "{\n  \"TagFilters\": {}\n}",
			"description": "<p>A CloudFormation stack or set of tags.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html\">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>",
			"routing": {
				"send": {
					"property": "ApplicationSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "Scaling Instructions",
			"name": "ScalingInstructions",
			"type": "json",
			"default": "[\n  {\n    \"ResourceId\": {},\n    \"ScalableDimension\": {},\n    \"MinCapacity\": {},\n    \"MaxCapacity\": {},\n    \"TargetTrackingConfigurations\": {},\n    \"PredefinedLoadMetricSpecification\": {},\n    \"CustomizedLoadMetricSpecification\": {},\n    \"ScheduledActionBufferTime\": {},\n    \"PredictiveScalingMaxCapacityBehavior\": {},\n    \"PredictiveScalingMaxCapacityBuffer\": {},\n    \"PredictiveScalingMode\": {},\n    \"ScalingPolicyUpdateBehavior\": {},\n    \"DisableDynamicScaling\": {}\n  }\n]",
			"description": "<p>The scaling instructions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html\">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>",
			"routing": {
				"send": {
					"property": "ScalingInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Scaling Plan"
					]
				}
			}
		},
];
