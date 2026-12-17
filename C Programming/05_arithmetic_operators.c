#include<stdio.h>
void main()
{
	int n1,n2,res;
	
	printf("enter first number:");
	scanf("%d",&n1);
	printf("\n enter second number:");
	scanf("%d",&n2);
	
	//arithmetic operator
	res=n1+n2;
	printf("\n addition of %d and %d is:%d",n1,n2,res);
	res=n1-n2;
	printf("\n subraction of %d and %d is:%d",n1,n2,res);
	res=n1*n2;
	printf("\n multiplication of %d and %d is:%d",n1,n2,res);
	res=n1/n2;
	printf("\n division of %d and %d is:%d",n1,n2,res);
	res=n1%n2;
	printf("\n modulas of %d and %d is:%d",n1,n2,res);
}
