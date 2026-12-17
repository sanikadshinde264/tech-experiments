#include<stdio.h>
void main()
{
	int n1,n2;
	
	printf("enter first number:");
	scanf("%d",&n1);
	printf("\n enter second number:");
	scanf("%d",&n2);
	
	//comparison operator
	//0=false 1=true
	printf("\n n1==n2:%d",n1==n2);
	printf("\n n1!=n2:%d",n1!=n2);
	printf("\n n1<n2:%d",n1<n2);
	printf("\n n1<=n2:%d",n1<=n2);
	printf("\n n1>n2:%d",n1>n2);
	printf("\n n1>=n2:%d",n1>=n2);
}
